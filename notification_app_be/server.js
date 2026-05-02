const express = require('express');
const axios = require('axios');
const routes = require('./routes');

const { setToken } = require('../logging_middleware/apiClient');

const app = express();
app.use(express.json());

const BASE_URL = "http://20.207.122.201/evaluation-service";

const userData = {
  email: "814723243004@trp.srmtrichy.edu.in",
  name: "Arvindh Babu V",
  mobileNo: "9384751199",
  githubUsername: "Arvindhbabu",
  rollNo: "814723243004",
  accessCode: "QkbpxH"
};

async function init() {
  try {
    // Register
    const regRes = await axios.post(`${BASE_URL}/register`, userData);
    const { clientID, clientSecret } = regRes.data;

    // Auth
    const authRes = await axios.post(`${BASE_URL}/auth`, {
      ...userData,
      clientID,
      clientSecret
    });

    await setToken(authRes.data.access_token);

    app.use('/api', routes);

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });

  } catch (err) {
    console.error("Startup error:", err.message);
  }
}

init();