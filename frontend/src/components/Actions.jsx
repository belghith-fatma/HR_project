import React, { useState } from 'react';
import api from '../services/api';
import modifier from '../assets/modifier.svg';
import supprimer from '../assets/supprimer.svg';

export default function Actions({ url, onEdit, onDeleted }) {
  const [erreur, setErreur] = useState('');

  const handleDelete = async () => {
    try {
      await api.delete(url);
      onDeleted();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur serveur.');
    }
  };

  return (
    <div>
      {onEdit && <button className="btn-icone" onClick={onEdit}><img src={modifier} alt="Modifier" /></button>}
      <button className="btn-icone" onClick={handleDelete}><img src={supprimer} alt="Supprimer" /></button>
      {erreur && <p className="erreur">{erreur}</p>}
    </div>
  );
}
