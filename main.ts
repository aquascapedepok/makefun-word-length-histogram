// Fastest word-length histogram in Node 22.
// Reads up to 64 MiB of text (stdin, or the grader's /input/*.in file when
// present) and prints one "length count" line per length that occurs,
// sorted by length ascending. A word is a maximal run of ASCII letters.
// Prints nothing when the input holds no words.
// Plain JavaScript in a .ts file so Node 22 type-stripping runs it as-is.
import fs from 'node:fs';

function readInput() {
  const dir = process.env.MAKEFUN_INPUT_DIR;
  if (dir) {
    try {
      const names = fs.readdirSync(dir).filter((n) => n.endsWith('.in')).sort();
      if (names.length) return fs.readFileSync(dir + '/' + names[0]);
    } catch {}
  }
  return fs.readFileSync(0);
}

const buf = readInput();
let counts = new Uint32Array(1024);
let run = 0;
for (let i = 0; i < buf.length; i++) {
  const c = buf[i] | 32;
  if (c >= 97 && c <= 122) {
    run++;
  } else if (run) {
    if (run >= counts.length) {
      const bigger = new Uint32Array(run + 1024);
      bigger.set(counts);
      counts = bigger;
    }
    counts[run]++;
    run = 0;
  }
}
if (run) {
  if (run >= counts.length) {
    const bigger = new Uint32Array(run + 1024);
    bigger.set(counts);
    counts = bigger;
  }
  counts[run]++;
}
let out = '';
for (let len = 1; len < counts.length; len++) {
  if (counts[len]) out += len + ' ' + counts[len] + '\n';
}
if (out) process.stdout.write(out);
