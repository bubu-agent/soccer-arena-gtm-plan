// Acceptance check for plan item gtm-plan: docs/marketing-plan.md follows docs/PRD.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'docs/marketing-plan.md');
const EM_DASH = String.fromCharCode(0x2014);
const SITE = 'https://nehamjain10.github.io/soccer-arena/';
const PAPER = 'https://nehamjain10.github.io/soccer-arena/soccer-arena.pdf';

function read() {
  assert.ok(fs.existsSync(file), 'docs/marketing-plan.md must exist');
  const text = fs.readFileSync(file, 'utf8');
  assert.ok(text.length < 80_000, 'plan must be under 80 KB');
  return text;
}

function sections(text) {
  const parts = text.split(/^## +/m).slice(1);
  return parts.map((p) => {
    const nl = p.indexOf('\n');
    return { title: (nl < 0 ? p : p.slice(0, nl)).trim(), body: nl < 0 ? '' : p.slice(nl + 1) };
  });
}

const WANTED = ['pitch', 'audiences', 'launch calendar', 'content', 'community', 'outbound', 'outreach', 'metrics'];

test('has the eight required sections in order', () => {
  const titles = sections(read()).map((s) => s.title.toLowerCase());
  assert.equal(titles.length, 8, `expected exactly 8 second-level headings, found ${titles.length}`);
  WANTED.forEach((w, i) => assert.ok(titles[i].includes(w), `heading ${i + 1} must contain "${w}", got "${titles[i]}"`));
});

test('one-line pitch is present and short', () => {
  const m = read().match(/^One-line pitch:\s*(.+)$/m);
  assert.ok(m, 'needs a line starting "One-line pitch:"');
  assert.ok(m[1].trim().length >= 20 && m[1].trim().length <= 200, 'pitch must be 20 to 200 characters');
});

test('launch calendar has enough dated or numbered entries', () => {
  const cal = sections(read()).find((s) => s.title.toLowerCase().includes('launch calendar'));
  const lines = cal.body.split('\n').filter((l) => /^\s*([-*]|\||\d+\.)/.test(l));
  const dated = lines.filter((l) => /\b(day|week)\s*\d+\b|\b(dec|december|jan|january|feb|february)\w*\.?\s+\d{1,2}\b/i.test(l));
  assert.ok(dated.length >= 8, `calendar needs at least 8 dated or day-numbered entries, found ${dated.length}`);
  assert.ok(/https:\/\/\S+/.test(cal.body), 'calendar must link a source for its timing hooks');
});

test('outbound table has 15 distinct, sourced rows', () => {
  const out = sections(read()).find((s) => s.title.toLowerCase().includes('outbound'));
  const rows = out.body.split('\n').filter((l) => l.trim().startsWith('|'));
  assert.ok(rows.length >= 3, 'outbound needs a markdown table');
  const header = rows[0].split('|').map((c) => c.trim().toLowerCase()).filter(Boolean);
  for (const col of ['name', 'why', 'channel', 'source']) assert.ok(header.includes(col), `table needs a ${col} column`);
  const data = rows.slice(1).filter((r) => !/^\|\s*:?-{2,}/.test(r.trim()));
  assert.ok(data.length >= 15, `need at least 15 outbound rows, found ${data.length}`);
  const names = new Set();
  for (const r of data) {
    const cells = r.split('|').slice(1, -1).map((c) => c.trim());
    assert.ok(cells.length >= 4 && cells.every(Boolean), `row has an empty cell: ${r.slice(0, 80)}`);
    const iName = header.indexOf('name');
    const iSource = header.indexOf('source');
    const name = cells[iName].toLowerCase().replace(/\[|\]|\(.*?\)/g, '').trim();
    assert.ok(!names.has(name), `duplicate outbound name: ${name}`);
    names.add(name);
    assert.ok(/https:\/\/[^\s)|]+/.test(cells[iSource]), `source must be an https link: ${cells[iName]}`);
    assert.ok(!/example\.(com|org)|localhost/i.test(cells[iSource]), `placeholder source: ${cells[iName]}`);
  }
});

test('two or three short outreach drafts', () => {
  const out = sections(read()).find((s) => s.title.toLowerCase().includes('outreach'));
  const drafts = out.body.split(/^### +/m).slice(1).filter((d) => /^draft/i.test(d.trim()));
  assert.ok(drafts.length >= 2 && drafts.length <= 3, `need 2 or 3 drafts, found ${drafts.length}`);
  for (const d of drafts) {
    const body = d.split('\n').slice(1).join('\n').trim();
    const words = body.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 20 && words <= 150, `draft must be 20 to 150 words, got ${words}`);
  }
});

test('metrics has numeric targets', () => {
  const met = sections(read()).find((s) => s.title.toLowerCase().includes('metrics'));
  const lines = met.body.split('\n').filter((l) => /^\s*([-*]|\||\d+\.)/.test(l) && /\d/.test(l));
  assert.ok(lines.length >= 5, `need at least 5 metric lines with numbers, found ${lines.length}`);
});

test('links the site and paper and avoids banned content', () => {
  const text = read();
  assert.ok(text.includes(SITE), 'must link the Soccer Arena site');
  assert.ok(text.includes(PAPER), 'must link the paper');
  assert.ok(!text.includes(EM_DASH), 'no em-dashes');
  assert.ok(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text), 'no email addresses');
  assert.ok(!/\bTBD\b|\bTODO\b|lorem ipsum|example\.com/i.test(text), 'no placeholder text');
});
