const fs = require("fs");
const path = require("path");

const loggerDir = path.join(__dirname, "../logs");
if (!fs.existsSync(loggerDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logger = {
  info: (msg) => {
    console.log(`[INFO] ${msg}`);
  },
  error: (msg) => {
    console.error(`[ERROR] ${msg}`);
  },
  warn: (msg) => {
    console.warn(`[WARN] ${msg}`);
  }
};

module.exports = { logger };