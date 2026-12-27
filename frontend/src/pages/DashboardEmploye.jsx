import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import iconeMissions from '../assets/missions.svg';
import iconePaie from '../assets/paie.svg';
import iconeConges from '../assets/conges.svg';

export default function DashboardEmploye() {
  const user = useSelector((state) => state.auth.user);
  const [missions, setMissions] = useState([]);
  const [conges, setConges] = useState([]);
  const [fiches, setFiches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const resMissions = await api.get('/missions');
        const resConges = await api.get('/conges');
        const resFiches = await api.get('/fiches-paie');
        setMissions(resMissions.data);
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

  const compter = (statut) => conges.filter((conge) => conge.statut === statut).length;
  const dernierSalaire = fiches.length > 0 ? fiches[fiches.length - 1].salaireNet : 0;

  return (
    <div>
      <Header sousTitre={`Bonjour ${user.prenom}`} />
      <div className="card-grid">
        <StatCard titre="Mes missions" valeur={missions.length} detail="Missions affectées" couleur="violet" icone={iconeMissions} />
        <StatCard titre="Mes fiches de paie" valeur={fiches.length} detail="Fiches disponibles" couleur="bleu" icone={iconePaie} />
        <StatCard titre="Congés en attente" valeur={compter('en_attente')} detail="Demandes à valider" couleur="indigo" icone={iconeConges} />
        <StatCard titre="Dernier salaire net" valeur={dernierSalaire + ' DT'} detail="Dernière fiche" couleur="sombre" icone={iconePaie} />
      </div>
      <div className="card">
        <h3>Résumé de mes congés <Link to="/conges">Demander un congé</Link></h3>
        <p className="ligne">Total des demandes : <strong>{conges.length}</strong></p>
        <p className="ligne">Acceptées : <strong>{compter('accepte')}</strong></p>
        <p className="ligne">Refusées : <strong>{compter('refuse')}</strong></p>
      </div>
    </div>
  );
}
