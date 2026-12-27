const Departement = require('../models/departementModel');
const User = require('../models/userModel');

const getAllDepartements = async (req, res) => {
  try {
    const departements = await Departement.find();
    res.status(200).json(departements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createDepartement = async (req, res) => {
  try {
    const { nom, description } = req.body;
    if (!nom) return res.status(400).json({ message: 'Le nom est obligatoire.' });
    const exists = await Departement.findOne({ nom });
    if (exists) return res.status(409).json({ message: 'Ce département existe déjà.' });

    const departement = await Departement.create({ nom, description });
    res.status(201).json(departement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateDepartement = async (req, res) => {
  try {
    const { nom, description } = req.body;
    const exists = await Departement.findOne({ nom });
    if (exists && exists._id.toString() !== req.params.id) return res.status(409).json({ message: 'Ce département existe déjà.' });

    const departement = await Departement.findByIdAndUpdate(req.params.id, { nom, description }, { new: true, runValidators: true });
    if (!departement) return res.status(404).json({ message: 'Département introuvable.' });
    res.status(200).json(departement);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const deleteDepartement = async (req, res) => {
  try {
    const employe = await User.findOne({ departement: req.params.id });
    if (employe) return res.status(400).json({ message: 'Suppression impossible : des employés sont dans ce département.' });

    const departement = await Departement.findByIdAndDelete(req.params.id);
    if (!departement) return res.status(404).json({ message: 'Département introuvable.' });
    res.status(200).json({ message: 'Département supprimé.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllDepartements, createDepartement, updateDepartement, deleteDepartement };
