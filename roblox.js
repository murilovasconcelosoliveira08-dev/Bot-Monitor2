// roblox.js
const rbx = require('noblox.js');

let logged = false;

/**
 * Faz login usando o cookie armazenado em process.env.ROBLOX_COOKIE.
 * Chamar antes de operações que necessitem autenticação.
 */
async function init() {
  if (logged) return; // evita relogin desnecessário
  const cookie = process.env.ROBLOX_COOKIE;
  if (!cookie) throw new Error('ROBLOX_COOKIE não definido nas env vars');
  await rbx.setCookie(cookie);
  logged = true;
}

/**
 * Seta o rank de um usuário (pelo username).
 * groupId pode ser lido de env ou passado como argumento.
 */
async function setRankByUsername(groupId, username, rank) {
  await init();
  const userId = await rbx.getIdFromUsername(username);
  await rbx.setRank(groupId, userId, parseInt(rank, 10));
  return true;
}

/**
 * Retorna info da conta logada (útil para teste).
 */
async function getCurrentUser() {
  await init();
  return rbx.getCurrentUser();
}

module.exports = {
  init,
  setRankByUsername,
  getCurrentUser,
};
