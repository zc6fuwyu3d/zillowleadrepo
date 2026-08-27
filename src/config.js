// src/config.js
require('dotenv').config();
module.exports = {
  apiKey: process.env.PROXYSCRAPE_API_KEY,
  apiBase: process.env.PROXYSCRAPE_API_BASE || 'https://api.proxyscrape.com',
  proxyProtocol: process.env.PROXY_PROTOCOL || 'http',
  proxyTimeout: Number(process.env.PROXY_TIMEOUT || 5000),
};
