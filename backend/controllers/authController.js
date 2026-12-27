const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '2h' });
};

const registerUser = async (req, res) => {
  try {
    const { nom, prenom, email, password } = req.body;
    if (!nom || !prenom || !email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires (mot de passe : 6 caractères minimum).' });
    }
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) return res.status(409).json({ message: 'Cet email est déjà utilisé.' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    await User.create({ nom, prenom, email, password: hashedPassword, statut: 'en_attente' });
    res.status(201).json({ message: "Inscription envoyée. L'administrateur doit accepter votre compte." });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis.' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ message: 'Identifiants invalides.' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Identifiants invalides.' });

    if (user.statut === 'en_attente') return res.status(403).json({ message: 'Votre compte est en attente de validation.' });
    if (user.statut === 'refuse') return res.status(403).json({ message: 'Votre inscription a été refusée.' });

    res.status(200).json({
      token: generateToken(user._id, user.role),
      user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: 'Nouveau mot de passe : 6 caractères minimum.' });
    }
    const user = await User.findById(req.user._id);
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Ancien mot de passe incorrect.' });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.status(200).json({ message: 'Mot de passe modifié avec succès.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { registerUser, loginUser, updatePassword };
