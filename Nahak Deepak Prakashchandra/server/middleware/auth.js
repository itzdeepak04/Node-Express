const jwt = require('jsonwebtoken');
const secretKey = "Deep@123";

module.exports = function(req, res, next) {
  const token = req.header('Authorization')?.split(' ')[1];
  if(!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded.user;
    next();
  } catch(err) {
    console.error(err);
    res.status(401).json({ message: 'Token is not valid' });
  }
};
