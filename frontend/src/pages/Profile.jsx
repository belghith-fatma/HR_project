import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';
import FormField from '../components/FormField';

export default function Profile() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ancien, setAncien] = useState('');
  const [nouveau, setNouveau] = useState('');
  const [erreur, setErreur] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchProfil() {
      try {
        const res = await api.get('/users/profile');
        setProfil(res.data);
      } catch (err) {
        setError('Impossible de charger le profil.');
      } finally {
        setLoading(false);
      }
    }
    fetchProfil();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setMessage('');
    try {
      const res = await api.put('/users/update-password', { oldPassword: ancien, newPassword: nouveau });
      setMessage(res.data.message);
      setAncien('');
      setNouveau('');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur serveur.');
    }
  };

  if (loading) return <p>Chargement du profil...</p>;
  if (error) return <p className="erreur">{error}</p>;

  return (
    <div>
      <Header  sousTitre="Mon profil" />
      <div className="card">
        <h3>Informations personnelles</h3>
        <div className="profil-grid">
          <p><strong>Nom :</strong> {profil.nom}</p>
          <p><strong>Prénom :</strong> {profil.prenom}</p>
          <p><strong>Email :</strong> {profil.email}</p>
          <p><strong>Téléphone :</strong> {profil.telephone || '-'}</p>
          <p><strong>Adresse :</strong> {profil.adresse || '-'}</p>
          <p><strong>Poste :</strong> {profil.poste || '-'}</p>
          <p><strong>Département :</strong> {profil.departement?.nom || '-'}</p>
          <p><strong>Date d'embauche :</strong> {profil.dateEmbauche ? new Date(profil.dateEmbauche).toLocaleDateString('fr-FR') : '-'}</p>
          <p><strong>Rôle :</strong> {profil.role === 'admin' ? 'Administrateur RH' : 'Employé'}</p>
        </div>
      </div>
      <form className="card" onSubmit={handleSubmit}>
        <h3>Changer mon mot de passe</h3>
        {erreur && <p className="erreur">{erreur}</p>}
        {message && <p className="succes">{message}</p>}
        <div className="form-grid">
          <FormField label="Ancien mot de passe" type="password" value={ancien} onChange={(e) => setAncien(e.target.value)} required />
          <FormField label="Nouveau mot de passe" type="password" value={nouveau} onChange={(e) => setNouveau(e.target.value)} required />
        </div>
        <button type="submit" className="btn-primary">Modifier le mot de passe</button>
      </form>
    </div>
  );
}
