const jwt = require("jsonwebtoken");

exports.verifyJwt = (req, res, next) => {
  let token = null;

  if (!req.headers.authorization) {
    return res.status(401).json({
      success: false,
      message: "Authorization header not present!",
    });
  }

  token = req.headers.authorization.split(" ")[1];

  try {
    const userDetails = jwt.verify(token, process.env.SECRET_KEY);
    req.user = userDetails; // decoded data ko request me attach kar diya
    next(); // ✅ Important: controller ko call karega
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token or token expired! Please login again.",
    });
  }
};
