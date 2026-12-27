import React from 'react';

export default function StatCard({ titre, valeur, detail, couleur, icone }) {
  return (
    <div className={`stat-card ${couleur}`}>
      <div>
        <p>{titre}</p>
        <h2>{valeur}</h2>
        <small>{detail}</small>
      </div>
      <img src={icone} alt="" />
    </div>
  );
}
