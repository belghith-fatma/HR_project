const mongoose = require('mongoose');

const fichePaieSchema = new mongoose.Schema(
  {
    employe: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: [true, "L'employé est obligatoire"] },
    mois: { type: Number, required: [true, 'Le mois est obligatoire'], min: 1, max: 12 },
    annee: { type: Number, required: [true, "L'année est obligatoire"], min: 2000 },
    salaireBase: { type: Number, required: [true, 'Le salaire de base est obligatoire'], min: 0 },
    primes: { type: Number, default: 0, min: 0 },
    retenues: { type: Number, default: 0, min: 0 },
    salaireNet: { type: Number, required: true, min: [0, 'Le salaire net ne peut pas être négatif'] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('FichePaie', fichePaieSchema);
