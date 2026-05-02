const { sendLog } = require('./apiClient');

async function Log(stack, level, pkg, message) {
  return sendLog({
    stack,
    level,
    package: pkg,
    message
  });
}

module.exports = Log;