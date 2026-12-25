function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || err.status || 500;
    const message =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Something went wrong";
        console.error(err);
 
         res.status(statusCode).json({
    success: false,
    message: message
  });
}
 module.exports = errorHandler;