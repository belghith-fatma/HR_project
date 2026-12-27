const mongoose = require('mongoose');

const departementSchema = new mongoose.Schema(
  {
    nom: { type: String, required: [true, 'Le nom du département est obligatoire'], unique: true, trim: true },
    description: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Departement', departementSchema);
