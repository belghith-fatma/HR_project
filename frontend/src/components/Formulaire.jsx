import React, { useState } from 'react';
import api from '../services/api';

export default function Formulaire({ titre, url, form, onSaved, onCancel, children }) {
  const [erreur, setErreur] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      setErreur('');
      if (form._id) {
        await api.put(`${url}/${form._id}`, form); 
      } else {
        await api.post(url, form); 
      }
      onSaved();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur serveur.');
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{titre}</h3>
      {erreur && <p className="erreur">{erreur}</p>}
      <div className="form-grid">{children}</div>
      <button type="submit" className="btn-primary">Enregistrer</button>
      <button type="button" className="btn" onClick={onCancel}>Annuler</button>
    </form>
  );
}
