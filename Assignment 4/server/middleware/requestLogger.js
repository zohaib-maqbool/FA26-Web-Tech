// Log each incoming request to demonstrate custom Express middleware.
module.exports = (req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
};
