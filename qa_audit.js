#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = __dirname;
const outCsv = process.argv[2] || null;

function collectQuestions(val, out = []) {
  if (!val) return out;
  if (Array.isArray(val)) {
    for (const item of val) {
      if (item && typeof item === 'object' && Array.isArray(item.o) && typeof item.a === 'number') {
        out.push(item);
      } else {
        collectQuestions(item, out);
      }
    }
  } else if (typeof val === 'object') {
    for (const k of Object.keys(val)) collectQuestions(val[k], out);
  }
  return out;
}

function getEn(x) {
  return String(Array.isArray(x) ? x[0] : (x || '')).trim();
}

function getHi(x) {
  return Array.isArray(x) ? String(x[1] || '').trim() : '';
}

function csvCell(v) {
  const s = String(v == null ? '' : v).replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

const files = fs.readdirSync(root)
  .filter(f => f.startsWith('hprof_') && f.endsWith('.js'))
  .sort();

const allIds = new Set();
const flagged = [];
let tot = 0, totDup = 0, totBad = 0, totNoHi = 0, totNoExp = 0, totBias = 0, totLongest = 0;

console.log('FILE               QS     A/B/C/D   NO_HI  NO_EXP  DUP  BIAS1.5x  LONGEST  BAD');
for (const f of files) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
  const qs = collectQuestions(ctx.window);
  const abcd = [0, 0, 0, 0];
  let noHi = 0, noExp = 0, dup = 0, bias = 0, longest = 0, bad = 0;

  for (const q of qs) {
    if (q.id) {
      if (allIds.has(q.id)) dup++;
      allIds.add(q.id);
    }
    if (!Array.isArray(q.o) || q.o.length < 2 || q.a < 0 || q.a >= q.o.length) {
      bad++;
      continue;
    }
    if (q.a < 4) abcd[q.a]++;
    if (!getHi(q.q)) noHi++;
    if (!getEn(q.e)) noExp++;

    const lens = q.o.map(o => getEn(o).length);
    const cl = lens[q.a];
    const dl = lens.filter((_, i) => i !== q.a);
    const avgD = dl.reduce((a, b) => a + b, 0) / dl.length;
    const maxL = Math.max(...lens);
    if (cl === maxL && lens.filter(x => x === maxL).length === 1) longest++;
    if (avgD > 0 && cl >= avgD * 1.5 && (cl - avgD) >= 15) {
      bias++;
      const distractors = q.o.filter((_, i) => i !== q.a).map(getEn);
      flagged.push({
        file: f,
        id: q.id || '',
        section: q.s || '',
        ratio: +(cl / avgD).toFixed(2),
        cl,
        avgD: +avgD.toFixed(1),
        qEn: getEn(q.q),
        correct: getEn(q.o[q.a]),
        d1: distractors[0] || '',
        d2: distractors[1] || '',
        d3: distractors[2] || ''
      });
    }
  }

  tot += qs.length; totDup += dup; totBad += bad; totNoHi += noHi;
  totNoExp += noExp; totBias += bias; totLongest += longest;
  console.log(
    f.padEnd(18),
    String(qs.length).padStart(4),
    abcd.join('/').padStart(12),
    String(noHi).padStart(6),
    String(noExp).padStart(7),
    String(dup).padStart(4),
    `${String(bias).padStart(4)} (${(100 * bias / qs.length).toFixed(0)}%)`.padStart(10),
    `${String(longest).padStart(4)}`.padStart(7),
    String(bad).padStart(4)
  );
}

console.log('---');
console.log(`TOTAL HPROF: ${tot} Qs | Dup IDs: ${totDup} | Bad: ${totBad} | Missing HI: ${totNoHi} | Missing Exp: ${totNoExp}`);
console.log(`Option Bias (>=1.5x & +15ch): ${totBias} (${(100 * totBias / tot).toFixed(1)}%) | Uniquely longest: ${totLongest} (${(100 * totLongest / tot).toFixed(1)}%)`);

// Quick SW check
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const m = sw.match(/const CACHE='([^']+)'/);
console.log(`Service Worker cache: ${m ? m[1] : 'UNKNOWN'}`);

if (outCsv) {
  flagged.sort((a, b) => b.ratio - a.ratio || (b.cl - b.avgD) - (a.cl - a.avgD));
  const lines = ['file,id,section,ratio,correct_len,avg_distractor_len,question_en,correct_option_en,distractor_1_en,distractor_2_en,distractor_3_en'];
  for (const r of flagged) {
    lines.push([r.file, r.id, r.section, r.ratio, r.cl, r.avgD, r.qEn, r.correct, r.d1, r.d2, r.d3].map(csvCell).join(','));
  }
  fs.mkdirSync(path.dirname(outCsv), { recursive: true });
  fs.writeFileSync(outCsv, '\uFEFF' + lines.join('\n'), 'utf8');
  console.log(`Exported ${flagged.length} flagged rows -> ${outCsv}`);
}
