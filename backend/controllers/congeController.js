const Conge = require('../models/congeModel');

const getAllConges = async (req, res) => {
  try {
    const filtre = req.user.role === 'admin' ? {} : { employe: req.user._id };
    const conges = await Conge.find(filtre).populate('employe', 'nom prenom email');
    res.status(200).json(conges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createConge = async (req, res) => {
  try {
    const { dateDebut, dateFin, motif } = req.body;
    if (new Date(dateFin) < new Date(dateDebut)) return res.status(400).json({ message: 'La date de fin doit être après la date de début.' });
    const conge = await Conge.create({ employe: req.user._id, dateDebut, dateFin, motif });
    res.status(201).json(conge);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const updateConge = async (req, res) => {
  try {
    const { dateDebut, dateFin, motif } = req.body;
    const conge = await Conge.findById(req.params.id);
    if (!conge) return res.status(404).json({ message: 'Demande introuvable.' });
    if (conge.employe.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Action interdite : vous n'êtes pas l'auteur." });
    if (conge.statut !== 'en_attente') return res.status(400).json({ message: 'Demande déjà traitée.' });
    if (new Date(dateFin) < new Date(dateDebut)) return res.status(400).json({ message: 'La date de fin doit être après la date de début.' });

    conge.dateDebut = dateDebut;
    conge.dateFin = dateFin;
    conge.motif = motif;
    const updated = await conge.save();
    res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const updateStatut = async (req, res) => {
  try {
    const { statut } = req.body;
    if (statut !== 'accepte' && statut !== 'refuse') return res.status(400).json({ message: 'Statut invalide.' });
    const conge = await Conge.findById(req.params.id);
    if (!conge) return res.status(404).json({ message: 'Demande introuvable.' });
    if (conge.statut !== 'en_attente') return res.status(400).json({ message: 'Demande déjà traitée.' });
    conge.statut = statut;
    const updated = await conge.save();
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteConge = async (req, res) => {
  try {
    const conge = await Conge.findById(req.params.id);
    if (!conge) return res.status(404).json({ message: 'Demande introuvable.' });
    const estAdmin = req.user.role === 'admin';
    if (conge.employe.toString() !== req.user._id.toString() && !estAdmin) return res.status(403).json({ message: "Action interdite : vous n'êtes pas l'auteur." });
    if (conge.statut !== 'en_attente' && !estAdmin) return res.status(400).json({ message: 'Demande déjà traitée.' });
    await Conge.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Demande supprimée.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllConges, createConge, updateConge, updateStatut, deleteConge };
