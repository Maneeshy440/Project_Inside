exports.sayHello = (req, res) => {
  res.status(200).json({
    success: true,
    error: false,
    message: "Hello World from professional Node.js setup!"
  });
};
