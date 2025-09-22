// Week 3: Handle RESP commands and return RESP-encoded replies
import { keyspace } from './state';

export function handleCommand(message: any): Buffer {
  // TODO parse command array and dispatch to keyspace
  return Buffer.from('+PONG\r\n');
}
