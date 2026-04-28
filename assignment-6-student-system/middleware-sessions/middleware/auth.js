const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.headers.authorization;
  const otp = req.headers.otp;

  if (!token || !otp) {
    return res.status(401).send("Token + OTP required");
  }

  try {
    jwt.verify(token, "secretkey");

    if (otp !== "123456") {
      return res.status(401).send("Invalid OTP");
    }

    next();
  } catch (err) {
    res.status(401).send("Invalid token");
  }
};

module.exports = auth;