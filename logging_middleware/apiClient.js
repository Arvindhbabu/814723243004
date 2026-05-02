const axios = require('axios');

let token = null;

function setToken(newToken) {
  token = newToken;
}

async function sendLog(logData) {
  try {
    const res = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      logData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    return res.data;
  } catch (err) {
    console.error("Log API error:", err.message);
  }
}

module.exports = { sendLog, setToken };