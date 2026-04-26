#!/usr/bin/env node
// Validate every agency in the catalog against agentagencies/v1.
//
// Each subfolder containing a COMPANY.md is treated as an independent scope.
// References (manager / reportsTo / skills / assignee / project / dependsOn /
// includes) must resolve WITHIN the agency — cross-agency refs are not allowed.
//
// Usage:
//   node scripts/validate-agentcompanies.js              # all agencies
//   node scripts/validate-agentcompanies.js paperasse    # one agency
//
// Exit code: 0 = ok, 1 = errors found.

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

// ─── tiny targeted YAML reader (we control the shape, avoid deps) ────────────

function readFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  return m ? m[1] : null;
}

const stripComment = v => v.replace(/\s+#.*$/, '').trim();

function getScalar(yaml, key) {
  const m = yaml.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'));
  if (!m) return null;
  return stripComment(m[1]).replace(/^['"]|['"]$/g, '').trim();
}

function getList(yaml, key) {
  const re = new RegExp(`^${key}:\\s*\\n((?:[ \\t]+-[^\\n]*\\n?)+)`, 'm');
  const m = yaml.match(re);
  if (!m) return [];
  return m[1]
    .split('\n')
    .map(line => line.match(/^\s+-\s+(.+?)\s*$/))
    .filter(Boolean)
    .map(mm => stripComment(mm[1]).replace(/^['"]|['"]$/g, '').trim())
    .filter(item => item && !item.includes(':')); // drop kv-object items
}

function getNestedList(yaml, parent, child) {
  const blockRe = new RegExp(`^${parent}:\\s*\\n((?:[ \\t]+[^\\n]*\\n?)+)`, 'm');
  const m = yaml.match(blockRe);
  if (!m) return [];
  const block = m[1].replace(/^  /gm, '');
  return getList(block, child);
}

// ─── walk helpers ────────────────────────────────────────────────────────────

function walk(dir, accept) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try { entries = fs.readdirSync(cur, { withFileTypes: true }); }
    catch { continue; }
    for (const e of entries) {
      if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'scripts') continue;
      // Skip template scaffolding.
      if (e.name === '_template') continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) stack.push(full);
      else if (accept(e.name, full)) out.push(full);
    }
  }
  return out;
}

const KIND_BY_FILENAME = {
  'COMPANY.md': 'company',
  'TEAM.md': 'team',
  'AGENTS.md': 'agent',
  'PROJECT.md': 'project',
  'TASK.md': 'task',
  'SKILL.md': 'skill',
};
const MANIFEST_NAMES = Object.keys(KIND_BY_FILENAME);

// ─── validate a single agency ────────────────────────────────────────────────

function validateAgency(agencyRoot, errors) {
  const rel = p => path.relative(agencyRoot, p);
  const fail = (file, msg) => errors.push(`[${path.basename(agencyRoot)}] ${rel(file)}: ${msg}`);

  const files = walk(agencyRoot, name => MANIFEST_NAMES.includes(name));
  const index = { company: new Map(), team: new Map(), agent: new Map(), project: new Map(), task: new Map(), skill: new Map() };
  const parsed = [];

  for (const file of files) {
    const filename = path.basename(file);
    const kind = KIND_BY_FILENAME[filename];
    const yaml = readFrontmatter(file);
    if (!yaml) {
      if (kind !== 'skill') fail(file, 'missing or malformed frontmatter');
      continue;
    }
    const declared = getScalar(yaml, 'slug') || getScalar(yaml, 'name');
    if (!declared) {
      fail(file, 'missing slug (and no name fallback)');
      continue;
    }
    // SKILL slug = its parent folder name (anchors to filesystem).
    const effectiveSlug = kind === 'skill' ? path.basename(path.dirname(file)) : declared;

    if (index[kind].has(effectiveSlug)) {
      fail(file, `duplicate ${kind} slug "${effectiveSlug}" (also in ${rel(index[kind].get(effectiveSlug).file)})`);
    } else {
      const entry = { file, kind, yaml, slug: effectiveSlug, dir: path.dirname(file) };
      index[kind].set(effectiveSlug, entry);
      parsed.push(entry);
    }
  }

  const mustExist = (file, kind, slug, label) => {
    if (!slug) return;
    if (!index[kind].has(slug)) fail(file, `${label} → unknown ${kind} "${slug}"`);
  };

  for (const m of parsed) {
    if (m.kind === 'company') {
      for (const t of getList(m.yaml, 'teams')) mustExist(m.file, 'team', t, 'teams[]');
    }
    if (m.kind === 'team') {
      mustExist(m.file, 'agent', getScalar(m.yaml, 'manager'), 'manager');
      for (const inc of getList(m.yaml, 'includes')) {
        const full = path.resolve(agencyRoot, inc);
        if (!fs.existsSync(full)) fail(m.file, `includes[] → missing path "${inc}"`);
      }
    }
    if (m.kind === 'agent') {
      mustExist(m.file, 'team', getScalar(m.yaml, 'reportsTo'), 'reportsTo');
      for (const s of getList(m.yaml, 'skills')) mustExist(m.file, 'skill', s, 'skills[]');
    }
    if (m.kind === 'project') {
      for (const t of getList(m.yaml, 'tasks')) {
        const task = index.task.get(t);
        if (!task) { fail(m.file, `tasks[] → unknown task "${t}"`); continue; }
        const taskProject = getScalar(task.yaml, 'project');
        if (taskProject !== m.slug) {
          fail(m.file, `tasks[] → "${t}" has project="${taskProject}" (expected "${m.slug}")`);
        }
      }
    }
    if (m.kind === 'task') {
      mustExist(m.file, 'agent', getScalar(m.yaml, 'assignee'), 'assignee');
      const projectSlug = getScalar(m.yaml, 'project');
      mustExist(m.file, 'project', projectSlug, 'project');
      for (const dep of getNestedList(m.yaml, 'metadata', 'dependsOn')) {
        const depTask = index.task.get(dep);
        if (!depTask) { fail(m.file, `metadata.dependsOn[] → unknown task "${dep}"`); continue; }
        const depProject = getScalar(depTask.yaml, 'project');
        if (depProject !== projectSlug) {
          fail(m.file, `metadata.dependsOn[] → "${dep}" belongs to project "${depProject}", not "${projectSlug}"`);
        }
      }
    }
  }

  return Object.fromEntries(Object.entries(index).map(([k, v]) => [k, v.size]));
}

// ─── discover agencies ───────────────────────────────────────────────────────

function discoverAgencies(only) {
  const candidates = fs.readdirSync(ROOT, { withFileTypes: true })
    .filter(e => e.isDirectory() && !e.name.startsWith('.') && !['node_modules', 'scripts'].includes(e.name))
    .map(e => e.name)
    .filter(name => fs.existsSync(path.join(ROOT, name, 'COMPANY.md')));
  if (only) {
    if (!candidates.includes(only)) {
      console.error(`✗ no agency named "${only}" (found: ${candidates.join(', ') || 'none'})`);
      process.exit(1);
    }
    return [only];
  }
  return candidates;
}

// ─── main ────────────────────────────────────────────────────────────────────

const only = process.argv[2];
const agencies = discoverAgencies(only);

if (agencies.length === 0) {
  console.log('No agencies found (expected at least one folder with COMPANY.md).');
  process.exit(0);
}

const errors = [];
for (const name of agencies) {
  const counts = validateAgency(path.join(ROOT, name), errors);
  const summary = Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ');
  console.log(`${name.padEnd(24)} ${summary}`);
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} error${errors.length > 1 ? 's' : ''}:\n`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

console.log(`\n✓ ${agencies.length} ${agencies.length === 1 ? 'agency' : 'agencies'} — all references resolve`);
