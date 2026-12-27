import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import Personne from '../components/Personne';
import iconeEmployes from '../assets/employes.svg';
import iconeAttente from '../assets/attente.svg';
import iconePaie from '../assets/paie.svg';
import iconeConges from '../assets/conges.svg';

export default function DashboardAdmin() {
  const [employees, setEmployees] = useState([]);
  const [conges, setConges] = useState([]);
  const [fiches, setFiches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const resUsers = await api.get('/users');
        const resConges = await api.get('/conges');
        const resFiches = await api.get('/fiches-paie');
        setEmployees(resUsers.data.filter((user) => user.role === 'employe'));
        setConges(resConges.data);
        setFiches(resFiches.data);
      } catch (err) {
        setError('Impossible de charger le tableau de bord.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  const comptesEnAttente = employees.filter((employe) => employe.statut === 'en_attente').length;
  const congesEnAttente = conges.filter((conge) => conge.statut === 'en_attente').length;

  return (
    <div>
      <Header  sousTitre="Tableau de bord" />
      <div className="card-grid">
        <StatCard titre="Total employés" valeur={employees.length} detail="Effectif actuel" couleur="violet" icone={iconeEmployes} />
        <StatCard titre="Comptes en attente" valeur={comptesEnAttente} detail="Inscriptions à valider" couleur="bleu" icone={iconeAttente} />
        <StatCard titre="Fiches de paie" valeur={fiches.length} detail="Enregistrées" couleur="indigo" icone={iconePaie} />
        <StatCard titre="Congés en attente" valeur={congesEnAttente} detail="Demandes à traiter" couleur="sombre" icone={iconeConges} />
      </div>
      <div className="card-grid">
        <div className="card">
          <h3>Demandes de congé <Link to="/conges">Tout voir</Link></h3>
          {conges.length === 0 && <p>Aucune demande de congé.</p>}
          {conges.map((conge) => (
            <div key={conge._id} className="ligne">
              <Personne personne={conge.employe} detail={conge.motif} />
              <span className={`badge ${conge.statut}`}>{conge.statut.split('_').join(' ')}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Employés <Link to="/employees">Tout voir</Link></h3>
          {employees.map((employe) => (
            <div key={employe._id} className="ligne"><Personne personne={employe} detail={employe.poste || 'Employé'} /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
