const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const protect = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable.' });
      }
      return next(); 
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Votre session a expiré, veuillez vous reconnecter.' });
      }
      return res.status(401).json({ message: 'Non autorisé, token invalide.' });
    }
  }
  return res.status(401).json({ message: 'Non autorisé, aucun token fourni.' });
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Accès refusé : droits administrateur requis.' });
};

module.exports = { protect, adminOnly };
