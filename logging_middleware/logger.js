const { sendLog } = require('./apiClient');

async function Log(stack, level, pkg, message) {
  return await sendLog({
    stack,
    level,
    package: pkg,
    message
  });
}

module.exports = Log;