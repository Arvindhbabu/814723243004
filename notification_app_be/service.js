const { getDueVehicles } = require('../vehicle_maintenance_scheduler/scheduler');
const Log = require('../logging_middleware/logger');

async function sendNotifications() {
  const vehicles = getDueVehicles();

  await Log("backend", "info", "service", "Fetched due vehicles");

  return vehicles.map(v => ({
    message: `${v.name} needs servicing`
  }));
}

module.exports = { sendNotifications };