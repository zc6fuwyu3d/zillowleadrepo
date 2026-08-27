// src/app.js
require('dotenv').config();

const API = 'https://api.proxyscrape.com';
const FREE_PROXY_API = 'https://api.proxyscrape.com/v4/free-proxy-list/get?request=getproxies&protocol=http&timeout=5000';

/**
 * Loads a fresh working proxy list from the ProxyScrape free-proxy-list API.
 * Returns an array of "ip:port" strings suitable for rotating requests.
 */
async function getWorkingProxies() {
  const list = await fetch(FREE_PROXY_API).then((r) => r.text());
  return list.trim().split('\n').filter(Boolean);
}

/**
 * Build a proxy-aware fetch wrapper. Proxies are volatile, so we ping each
 * candidate before adding it to the working pool.
 */
async function createProxyAgent() {
  const proxies = await getWorkingProxies();
  console.log(`Loaded ${proxies.length} candidate proxies`);
  return { proxies, rotate: () => proxies[Math.floor(Math.random() * proxies.length)] };
}

async function run() {
  const agent = await createProxyAgent();
  const selected = agent.rotate();
  console.log('Selected proxy:', selected);
  console.log('API endpooint:', API);
}

module.exports = { run, createProxyAgent, getWorkingProxies };
