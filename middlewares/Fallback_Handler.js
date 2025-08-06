function fallbackHandler(req, res, next) {
  res.status(404).json({
    message: "Route not found",
    error: true,
  });
  next();
}

module.exports = fallbackHandler; 