# Fastest word-length histogram in Node 22

Entry for the make.fun bounty "Fastest word-length histogram in Node 22"
(https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c).

Reads up to 64 MiB of text from stdin and prints a word-length histogram:
a word is a maximal run of ASCII letters; for every length that occurs it
prints one line `<length> <count>`, sorted by length ascending. Prints
nothing when the input holds no words.

Run: `node main.ts < input.txt`

Single file, no dependencies, plain JavaScript inside `main.ts` so Node 22
type-stripping runs it as-is. The program also reads the grader's
`/input/*.in` file when `MAKEFUN_INPUT_DIR` is set.
