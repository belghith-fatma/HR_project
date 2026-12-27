import React from 'react';

export default function Personne({ personne, detail }) {
  if (!personne) return <span>-</span>;
  return (
    <div className="personne">
      <span className="avatar">{personne.prenom.charAt(0)}{personne.nom.charAt(0)}</span>
      <div>
        <strong>{personne.prenom} {personne.nom}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}
