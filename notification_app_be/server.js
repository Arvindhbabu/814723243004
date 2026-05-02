const express = require('express');
require('dotenv').config();

const routes = require('./routes');
const { registerAndAuth } = require('../logging_middleware/apiClient');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    if (!process.env.ACCESS_TOKEN) {
      console.log('No token found. Registering & authenticating...');
      await registerAndAuth();
      console.log('Token acquired and stored in .env');
    } else {
      console.log('Using existing ACCESS_TOKEN from .env');
    }

    app.use('/api', routes);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error('Startup failed:', err.response?.data || err.message);
  }
}

start();