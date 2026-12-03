const errorMiddleware = (err, req, res, next) => {
  console.log(err);

  res.status(500).json({
    sucess: false,
    message: err.message || "Something went wrong",
  });
};

module.exports = errorMiddleware;
