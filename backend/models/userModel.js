const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    nom: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },
    prenom: { type: String, required: [true, 'Le prénom est obligatoire'], trim: true },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z]+\.[a-z]+@proxym-it\.com$/, "L'email doit respecter le format prenom.nom@proxym-it.com"]
    },
    password: { type: String, required: [true, 'Le mot de passe est obligatoire'], minlength: [6, '6 caractères minimum'] },
    telephone: { type: String },
    adresse: { type: String },
    poste: { type: String },
    dateEmbauche: { type: Date },
    salaireBase: { type: Number, min: 0 },
    departement: { type: mongoose.Schema.Types.ObjectId, ref: 'Departement' },
    role: { type: String, enum: ['admin', 'employe'], default: 'employe' },
    statut: { type: String, enum: ['en_attente', 'accepte', 'refuse'], default: 'accepte' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
