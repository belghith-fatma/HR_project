const Mission = require('../models/missionModel');

const getAllMissions = async (req, res) => {
  try {
    const filtre = req.user.role === 'admin' ? {} : { employes: req.user._id };
    const missions = await Mission.find(filtre).populate('employes', 'nom prenom email');
    res.status(200).json(missions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createMission = async (req, res) => {
  try {
    const { titre, description, dateDebut, dateFin, statut, employes } = req.body;
    if (new Date(dateFin) < new Date(dateDebut)) {
      return res.status(400).json({ message: 'La date de fin doit être après la date de début.' });
    }
    const mission = await Mission.create({ titre, description, dateDebut, dateFin, statut, employes });
    res.status(201).json(mission);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const updateMission = async (req, res) => {
  try {
    const { titre, description, dateDebut, dateFin, statut, employes } = req.body;
    if (new Date(dateFin) < new Date(dateDebut)) {
      return res.status(400).json({ message: 'La date de fin doit être après la date de début.' });
    }
    const mission = await Mission.findByIdAndUpdate(
      req.params.id,
      { titre, description, dateDebut, dateFin, statut, employes },
      { new: true, runValidators: true }
    );
    if (!mission) return res.status(404).json({ message: 'Mission introuvable.' });
    res.status(200).json(mission);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const deleteMission = async (req, res) => {
  try {
    const mission = await Mission.findByIdAndDelete(req.params.id);
    if (!mission) return res.status(404).json({ message: 'Mission introuvable.' });
    res.status(200).json({ message: 'Mission supprimée.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllMissions, createMission, updateMission, deleteMission };
