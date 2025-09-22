import { keyspace } from './state';

export function handleLine(line: string): string {
  const [cmd, ...args] = line.trim().split(/\s+/);
  if (!cmd) return '';
  switch (cmd.toUpperCase()) {
    case 'SET': {
      const k = args[0]; const v = args.slice(1).join(' ');
      keyspace.set(k, v);
      return 'OK';
    }
    case 'GET': {
      const k = args[0];
      const v = keyspace.get(k);
      return v === undefined ? '(nil)' : String(v);
    }
    case 'DEL': {
      const n = args.reduce((acc, k) => acc + (keyspace.delete(k) ? 1 : 0), 0);
      return String(n);
    }
    case 'EXISTS': {
      const k = args[0];
      return keyspace.has(k) ? '1' : '0';
    }
    case 'INCR': {
      const k = args[0];
      const cur = Number(keyspace.get(k) ?? 0);
      const nxt = cur + 1;
      keyspace.set(k, String(nxt));
      return String(nxt);
    }
    case 'HELP': return 'Commands: SET GET DEL EXISTS INCR';
    default: return '(error) unknown command';
  }
}
