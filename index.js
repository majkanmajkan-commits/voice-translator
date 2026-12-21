
import { Client, Events } from '@fluxerjs/core';
import { createServer } from 'node:http';

const port = process.env.PORT || 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Voice Translator is online!');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`HTTP server is listening on port ${port}`);
});

const client = new Client();

client.on(Events.Ready, () => {
  console.log('Voice Translator is online!');
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    await message.reply('Pong! Voice Translator is online!');
  }
});

client.on('error', (error) => {
  console.error('Bot error:', error);
});

if (!process.env.FLUXER_BOT_TOKEN) {
  throw new Error('FLUXER_BOT_TOKEN is missing!');
}

await client.login(process.env.FLUXER_BOT_TOKEN);
