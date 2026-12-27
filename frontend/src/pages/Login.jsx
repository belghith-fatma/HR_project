import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import FormField from '../components/FormField';
import Footer from '../components/Footer';
import logo from '../assets/proxym_logo.png';
import fond from '../assets/proxym-background.png';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate(res.data.user.role === 'admin' ? '/admin' : '/employe');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  return (
    <div className="login-page" style={{ backgroundImage: `url(${fond})` }}>
      <img src={logo} alt="Proxym" />
      <form className="login-card" onSubmit={handleSubmit}>
        <h1><span>Plateforme</span> RH</h1>
        <p>Entrez vos identifiants pour continuer</p>
        {erreur && <p className="erreur">{erreur}</p>}
        <FormField label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <FormField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Se connecter</button>
        <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
      </form>
      <Footer />
    </div>
  );
}
