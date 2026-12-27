const mongoose = require('mongoose');

const missionSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    description: { type: String, required: [true, 'La description est obligatoire'] },
    dateDebut: { type: Date, required: [true, 'La date de début est obligatoire'] },
    dateFin: { type: Date, required: [true, 'La date de fin est obligatoire'] },
    statut: { type: String, enum: ['en_attente', 'en_cours', 'terminee'], default: 'en_attente' },
    employes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mission', missionSchema);
