// index.js
require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const roblox = require('./roblox'); // Certifique-se de que o roblox.js está na mesma pasta

// Configurações
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const GROUP_ID = parseInt(process.env.GROUP_ID, 10);
const ALLOWED_USERS = process.env.ALLOWED_USERS
  ? process.env.ALLOWED_USERS.split(',').map(id => id.trim())
  : [];

// Testa se o token está sendo lido
console.log('Token lido:', DISCORD_TOKEN ? '✅ OK' : '❌ VAZIO');

// Evento: Bot online
client.once('ready', async () => {
  console.log(`✅ Bot Discord online: ${client.user.tag}`);

  try {
    const info = await roblox.getCurrentUser();
    console.log(`✅ Logado no Roblox como: ${info.UserName} (ID: ${info.UserID})`);
  } catch (err) {
    console.error('❌ Erro ao logar no Roblox:', err.message || err);
  }
});

// Evento: Mensagens recebidas
client.on('messageCreate', async (message) => {
  if (message.author.bot) return; // Ignora bots
  if (!message.content.startsWith('!setrank')) return; // Ignora mensagens que não são do comando

  const parts = message.content.trim().split(/\s+/);
  const username = parts[1];
  const rank = parts[2];

  if (!username || !rank) {
    return message.reply('Uso correto: `!setrank [NickRoblox] [RankNumber]`');
  }

  // Verifica se o usuário está na lista de permitidos
  if (!ALLOWED_USERS.includes(message.author.id)) {
    return message.reply('❌ Você não tem permissão para usar este comando.');
  }

  try {
    await roblox.setRankByUsername(GROUP_ID, username, rank);
    console.log(`[LOG] ${message.author.tag} alterou rank de ${username} para ${rank}`);
    message.reply(`✅ Rank de **${username}** alterado para **${rank}**.`);
  } catch (err) {
    console.error('❌ Erro ao alterar rank:', err);
    message.reply(`❌ Falha ao alterar rank: ${err.message || err}`);
  }
});

// Loga no Discord
client.login(DISCORD_TOKEN);
