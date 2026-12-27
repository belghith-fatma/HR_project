const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const Conge = require('../models/congeModel');
const FichePaie = require('../models/fichePaieModel');
const Mission = require('../models/missionModel');

const getUserProfile = async (req, res) => {
  try {
    const user = await req.user.populate('departement');
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').populate('departement');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { nom, prenom, email, password, telephone, adresse, poste, dateEmbauche, salaireBase, departement } = req.body;
    if (!email || !password || password.length < 6) return res.status(400).json({ message: 'Email et mot de passe (6 caractères) requis.' });
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    await User.create({ nom, prenom, email, password: hashedPassword, telephone, adresse, poste, dateEmbauche, salaireBase, departement: departement || null });
    res.status(201).json({ message: 'Employé ajouté.' });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { nom, prenom, email, telephone, adresse, poste, dateEmbauche, salaireBase, departement, statut } = req.body;
    if (req.params.id === req.user._id.toString()) return res.status(403).json({ message: 'Compte administrateur protégé.' });
    const memeEmail = await User.findOne({ email: email.toLowerCase() });
    if (memeEmail && memeEmail._id.toString() !== req.params.id) return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { nom, prenom, email, telephone, adresse, poste, dateEmbauche, salaireBase, departement: departement || null, statut },
      { new: true, runValidators: true } 
    );
    if (!user) return res.status(404).json({ message: 'Employé introuvable.' });
    res.status(200).json({ message: 'Employé modifié.' });
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) return res.status(403).json({ message: 'Compte administrateur protégé.' });
    const conge = await Conge.findOne({ employe: req.params.id });
    const fiche = await FichePaie.findOne({ employe: req.params.id });
    const mission = await Mission.findOne({ employes: req.params.id });
    if (conge || fiche || mission) return res.status(400).json({ message: 'Suppression impossible : cet employé possède des données associées.' });
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Employé introuvable.' });
    res.status(200).json({ message: 'Employé supprimé.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getUserProfile, getAllUsers, createUser, updateUser, deleteUser };
