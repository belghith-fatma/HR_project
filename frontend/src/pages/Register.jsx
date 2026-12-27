import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import FormField from '../components/FormField';
import Footer from '../components/Footer';
import logo from '../assets/proxym_logo.png';
import fond from '../assets/proxym-background.png';

export default function Register() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/register', { nom, prenom, email, password });
      setMessage(res.data.message); 
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  return (
    <div className="login-page" style={{ backgroundImage: `url(${fond})` }}>
      <img src={logo} alt="Proxym" />
      <form className="login-card" onSubmit={handleSubmit}>
        <h1><span>Créer</span> un compte</h1>
        <p>Votre compte sera activé par l'administrateur</p>
        {erreur && <p className="erreur">{erreur}</p>}
        {message && <p className="succes">{message}</p>}
        <FormField label="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
        <FormField label="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
        <FormField label="E-mail (prenom.nom@proxym-it.com)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <FormField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">S'inscrire</button>
        <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
      </form>
      <Footer />
    </div>
  );
}
