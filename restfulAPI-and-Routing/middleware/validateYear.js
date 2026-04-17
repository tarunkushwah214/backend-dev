module.exports = (req, res, next) => {
  const { year } = req.body;

  if (year && (isNaN(year) || year < 1900 || year > 2026)) {
    return res.status(400).send("Invalid year");
  }

  next();
};