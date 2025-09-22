// Week 1–2: simple REPL without networking
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { handleLine } from './core/cli_commands';

const rl = readline.createInterface({ input, output });

console.log('UjiCache CLI (v0.1). Type HELP or Ctrl+C to exit.');
for await (const line of rl) {
  const out = handleLine(line);
  console.log(out);
}
