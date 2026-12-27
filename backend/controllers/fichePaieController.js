const FichePaie = require('../models/fichePaieModel');

const getAllFichesPaie = async (req, res) => {
  try {
    const filtre = req.user.role === 'admin' ? {} : { employe: req.user._id };
    const fiches = await FichePaie.find(filtre).populate('employe', 'nom prenom email');
    res.status(200).json(fiches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createFichePaie = async (req, res) => {
  try {
    const { employe, mois, annee, salaireBase, primes, retenues } = req.body;
    const exists = await FichePaie.findOne({ employe, mois, annee });
    if (exists) return res.status(409).json({ message: 'Une fiche existe déjà pour cet employé et cette période.' });

    const salaireNet = Number(salaireBase) + Number(primes || 0) - Number(retenues || 0);
    const fiche = await FichePaie.create({ employe, mois, annee, salaireBase, primes: primes || 0, retenues: retenues || 0, salaireNet });
    res.status(201).json(fiche);
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const updateFichePaie = async (req, res) => {
  try {
    const { mois, annee, salaireBase, primes, retenues } = req.body;
    const fiche = await FichePaie.findById(req.params.id);
    if (!fiche) return res.status(404).json({ message: 'Fiche de paie introuvable.' });

    const exists = await FichePaie.findOne({ employe: fiche.employe, mois, annee });
    if (exists && exists._id.toString() !== req.params.id) return res.status(409).json({ message: 'Une fiche existe déjà pour cette période.' });

    fiche.mois = mois;
    fiche.annee = annee;
    fiche.salaireBase = salaireBase;
    fiche.primes = primes || 0;
    fiche.retenues = retenues || 0;
    fiche.salaireNet = Number(salaireBase) + Number(primes || 0) - Number(retenues || 0);
    const updated = await fiche.save();
    res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
    res.status(500).json({ message: err.message });
  }
};

const deleteFichePaie = async (req, res) => {
  try {
    const fiche = await FichePaie.findByIdAndDelete(req.params.id);
    if (!fiche) return res.status(404).json({ message: 'Fiche de paie introuvable.' });
    res.status(200).json({ message: 'Fiche de paie supprimée.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllFichesPaie, createFichePaie, updateFichePaie, deleteFichePaie };
