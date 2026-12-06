
import { Client, Events } from '@fluxerjs/core';

const client = new Client();

client.on(Events.Ready, () => {
  console.log('Voice Translator is online!');
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    await message.reply('Pong! Voice Translator is online.');
  }
});

client.on('error', (error) => {
  console.error('Bot error:', error);
});

await client.login(process.env.FLUXER_BOT_TOKEN);
