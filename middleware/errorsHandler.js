function errorHandler(err, res) {
    const statusCode = err.statusCode || err.status || 500;
    const chahak =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Something went wrong";
        console.error(err);
 
         res.status(statusCode).json({
    success: false,
    message: chahak
  });
}
 module.exports = errorHandler;