const mongoose = require('mongoose');

const congeSchema = new mongoose.Schema(
  {
    employe: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dateDebut: { type: Date, required: [true, 'La date de début est obligatoire'] },
    dateFin: { type: Date, required: [true, 'La date de fin est obligatoire'] },
    motif: { type: String, required: [true, 'Le motif est obligatoire'], trim: true },
    statut: { type: String, enum: ['en_attente', 'accepte', 'refuse'], default: 'en_attente' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Conge', congeSchema);
