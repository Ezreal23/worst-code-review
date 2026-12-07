// The Worst Sentence in a Code Review — the entry program (Node 22,
// standard library only). It writes one line to /output/entry.txt: the
// single worst sentence someone could hear in a code review, said as the
// line itself, with no setup or explanation. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The sentence, in two beats: the setup (the reviewer's eye lands on a
// variable called data2) and the turn (it is somehow still the clearest
// name in the file). The laugh comes from recognition — every developer
// has seen a data2 — and the sting is that praising the worst name damns
// the whole file. It names a concrete thing (a variable name), sounds
// like something a person would really say across a desk, and avoids the
// stock lines about not compiling, working on my machine, or somebody
// else's tests.
const SETUP = 'Your variable is called data2,';
const TURN = 'and it is somehow still the clearest name in this file.';

const MAX_CHARS = 280;

const line = `${SETUP} ${TURN}`;

// The gate's own rules, checked here before the file is written: 1 to 280
// characters, not only white space, exactly one line, no line breaks, no
// leading or trailing white space, no trailing newline.
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(line)) {
  throw new Error('line must stay a single line');
}
if (line.trim() !== line) {
  throw new Error('line must not start or end with white space');
}
// The line must name a concrete thing a reviewer is looking at — a diff,
// a pull request, a variable name, a test or a release (judge criterion
// 3) — instead of gesturing at bad code in general.
if (!/variable|diff|pull request|test|release/i.test(line)) {
  throw new Error('line must name a concrete code-review thing');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`${line.length} characters written to ${join(out, 'entry.txt')}`);
