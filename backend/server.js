const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const departementRoutes = require('./routes/departementRoutes');
const missionRoutes = require('./routes/missionRoutes');
const congeRoutes = require('./routes/congeRoutes');
const fichePaieRoutes = require('./routes/fichePaieRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173', process.env.CLIENT_URL] }));
app.use(express.json()); 

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/departements', departementRoutes);
app.use('/api/missions', missionRoutes);
app.use('/api/conges', congeRoutes);
app.use('/api/fiches-paie', fichePaieRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue dans SmartRH API' });
});

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur demarre sur le port ${PORT}`);
    });
  } catch (err) {
    console.error('Erreur de demarrage du serveur :', err.message);
    process.exit(1);
  }
})();
