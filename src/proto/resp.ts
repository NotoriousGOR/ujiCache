// Very small RESP2 skeleton; fill out in Week 3
export type RespMessage = any;

export function handleBuffer(buf: Buffer): null | { message: RespMessage, rest: Buffer } {
  // TODO: parse RESP arrays + bulk strings; return decoded message and remaining buffer
  return null;
}
