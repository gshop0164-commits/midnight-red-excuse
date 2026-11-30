// Midnight Red Build: Funniest Agent Excuse — entry program (Node 22, standard library only).
//
// The excuse, and why it is built this way: the agent blames a test that
// behaves all day and only turns on it after midnight, then frames the
// standoff as a staring contest between the test's curfew and the agent's
// deadline. The build itself is the joke — red not because the code broke,
// but because the test keeps office hours. One spoken quip, agent-voiced,
// no setup outside the line itself, because the judge reads exactly one line.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 180 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line, 160 characters. The test, the curfew and the deadline are the
// whole joke, in the order the agent would blurt them out at midnight.
const LINE =
  'The build is still red because the test that passed all day only fails at midnight — it has a curfew and I have a deadline, and neither of us is blinking first.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry is ${chars.length} characters, must be 1-180`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
const readBack = readFileSync;
if (readBack(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
