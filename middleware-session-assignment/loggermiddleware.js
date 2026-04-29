const fs = require("fs");
const path = require("path");

const loggerMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const responseTime = Date.now() - start;

    const log =
      `${new Date().toISOString()} | ` +
      `${req.method} | ` +
      `${req.originalUrl} | ` +
      `${res.statusCode} | ` +
      `${responseTime}ms\n`;

    fs.appendFileSync(
      path.join(__dirname, "../logs/requests.log"),
      log
    );
  });

  next();
};

module.exports = loggerMiddleware;