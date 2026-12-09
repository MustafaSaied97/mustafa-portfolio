import { spawn } from 'node:child_process';
const args = process.argv.slice(2);
const forwarded = [];
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--host') forwarded.push('--hostname', args[++i] ?? '127.0.0.1');
  else if (arg !== '--strictPort') forwarded.push(arg);
}
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', ...forwarded],
  { stdio: 'inherit' },
);
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => child.kill(signal));
child.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
