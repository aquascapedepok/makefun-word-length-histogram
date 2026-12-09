// Fastest word-length histogram in Node 22.
// Reads up to 64 MiB of text from stdin, or from the first *.in file in
// $MAKEFUN_INPUT_DIR when that directory is set. A word is a maximal run
// of ASCII letters. Prints one "length count" line per length present,
// sorted by length ascending; prints nothing when there is no word.
import fs from 'node:fs';

function loadInput() {
  const dir = process.env.MAKEFUN_INPUT_DIR;
  if (dir) {
    try {
      const files = fs.readdirSync(dir).filter((name) => name.endsWith('.in')).sort();
      if (files.length > 0) return fs.readFileSync(dir + '/' + files[0]);
    } catch {
      // Fall through to stdin if the directory cannot be read.
    }
  }
  return fs.readFileSync(0);
}

const data = loadInput();
const tally = [0];
let current = 0;

function flush() {
  if (current === 0) return;
  while (tally.length <= current) tally.push(0);
  tally[current] += 1;
  current = 0;
}

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  const isLetter = (b >= 65 && b <= 90) || (b >= 97 && b <= 122);
  if (isLetter) {
    current += 1;
  } else {
    flush();
  }
}
flush();

let out = '';
for (let n = 1; n < tally.length; n++) {
  if (tally[n] > 0) out += n + ' ' + tally[n] + '\n';
}
if (out) process.stdout.write(out);
