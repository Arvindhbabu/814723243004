const vehicles = require('./data');

function getDueVehicles() {
  return vehicles.filter(v => v.lastService > 20);
}

module.exports = { getDueVehicles };