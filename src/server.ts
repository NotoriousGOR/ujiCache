// Week 3 onwards: TCP server + RESP
import net from 'node:net';
import { handleBuffer } from './proto/resp';
import { handleCommand } from './core/commands';

const PORT = 6380;

const server = net.createServer((socket) => {
  let buffer = Buffer.alloc(0);

  socket.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    for (;;) {
      const res = handleBuffer(buffer);
      if (!res) break;
      const { message, rest } = res;
      buffer = rest;
      const reply = handleCommand(message);
      socket.write(reply);
    }
  });

  socket.on('error', (err) => {
    console.error('socket error', err);
  });
});

server.listen(PORT, () => {
  console.log(`UjiCache listening on ${PORT}`);
});
