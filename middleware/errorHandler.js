module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const details = err.details ? err.details.map((detail) => detail.message) : undefined;

  res.status(status).json({
    error: {
      message,
      details,
    },
  });
};
