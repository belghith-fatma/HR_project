import React, { useState } from 'react';
import api from '../services/api';

export default function Decision({ url, donnees, onSaved }) {
  const [erreur, setErreur] = useState('');

  const handleStatut = async (statut) => {
    try {
      await api.put(url, { ...donnees, statut });
      onSaved();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur serveur.');
    }
  };

  return (
    <div>
      <button className="btn btn-success" onClick={() => handleStatut('accepte')}>Accepter</button>
      <button className="btn btn-danger" onClick={() => handleStatut('refuse')}>Refuser</button>
      {erreur && <p className="erreur">{erreur}</p>}
    </div>
  );
}
