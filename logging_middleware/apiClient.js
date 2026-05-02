const axios = require('axios');
const fs = require('fs');
require('dotenv').config();
const BASE_URL = process.env.BASE_URL;
let token = process.env.ACCESS_TOKEN || null;
function persistToken(newToken) {
  token = newToken;

  const envPath = '.env';
  let content = '';
  if (fs.existsSync(envPath)) {
    content = fs.readFileSync(envPath, 'utf8');
    if (content.includes('ACCESS_TOKEN=')) {
      content = content.replace(/ACCESS_TOKEN=.*/g, `ACCESS_TOKEN=${newToken}`);
    } else {
      content += `\nACCESS_TOKEN=${newToken}`;
    }
  } else {
    content = `ACCESS_TOKEN=${newToken}`;
  }
  fs.writeFileSync(envPath, content);
}

async function registerAndAuth() {
  const userData = {
    email: process.env.EMAIL,
    name: process.env.NAME,
    mobileNo: process.env.MOBILE,
    githubUsername: process.env.GITHUB,
    rollNo: process.env.ROLLNO,
    accessCode: process.env.ACCESS_CODE
  };

  const missing = Object.entries(userData)
    .filter(([, v]) => !v)
    .map(([k]) => k);

  if (missing.length) {
    throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  }

  const reg = await axios.post(`${BASE_URL}/register`, userData);
  const { clientID, clientSecret } = reg.data;

  const auth = await axios.post(`${BASE_URL}/auth`, {
    ...userData,
    clientID,
    clientSecret
  });

  persistToken(auth.data.access_token);
  return token;
}

async function sendLog(logData) {
  if (!token) {
    throw new Error('No access token available');
  }

  const res = await axios.post(
    `${BASE_URL}/logs`,
    logData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
  return res.data;
}

module.exports = {
  registerAndAuth,
  sendLog
};