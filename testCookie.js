require('dotenv').config();
const rbx = require('noblox.js');

console.log('Tentando ler cookie do .env:', process.env.ROBLOX_COOKIE ? 'OK' : 'NÃO OK');

async function test() {
  try {
    console.log('Tentando logar no Roblox...');
    await rbx.setCookie(process.env.ROBLOX_COOKIE);
    const user = await rbx.getCurrentUser();
    console.log('✅ Logado com sucesso! Username:', user.UserName, 'ID:', user.UserID);
  } catch (err) {
    console.error('❌ Erro ao logar:', err.message || err);
  }
}

test();
