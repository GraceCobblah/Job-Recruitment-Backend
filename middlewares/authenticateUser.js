const jwt = require("jsonwebtoken"); 

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization; 
  // Must be in form: Bearer <token>
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" }); // If the Authorization header is missing or does not start with "Bearer ", send a 401 Unauthorized response.
  }

  const token = authHeader.split(" ")[1]; 

  if (!token) {
    // If the token is not present in the Authorization header, send a 401 Unauthorized response.
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); 
    req.user = decoded; 
    next(); // Call the next middleware or route handler in the stack
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
