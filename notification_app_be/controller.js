const { sendNotifications } = require('./service');
const Log = require('../logging_middleware/logger');

async function notify(req, res) {
  try {
    await Log("backend", "info", "controller", "Notify endpoint hit");

    const data = await sendNotifications();

    res.status(200).json({
      success: true,
      data
    });
  } catch (err) {
    await Log("backend", "error", "controller", err.message);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
}

module.exports = { notify };