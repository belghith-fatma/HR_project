import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Header from '../components/Header';
import Formulaire from '../components/Formulaire';
import FormField from '../components/FormField';
import Actions from '../components/Actions';
import Decision from '../components/Decision';
import Personne from '../components/Personne';

export default function Conges() {
  const estAdmin = useSelector((state) => state.auth.user.role) === 'admin';
  const [conges, setConges] = useState([]);
  const [form, setForm] = useState(null);
  const [statutActif, setStatutActif] = useState('tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchConges() {
    try {
      const res = await api.get('/conges');
      setConges(res.data);
    } catch (err) {
      setError('Impossible de charger les congés.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchConges(); }, []);

  if (loading) return <p>Chargement des congés...</p>;
  if (error) return <p className="erreur">{error}</p>;

  const congesFiltres = conges.filter((conge) => statutActif === 'tous' || conge.statut === statutActif);

  return (
    <div>
      <Header sousTitre="Congés" />
      {!estAdmin && <button className="btn-primary btn-ajouter" onClick={() => setForm({})}>+ Demander un congé</button>}
      {form && (
        <Formulaire titre="Demande de congé" url="/conges" form={form} onCancel={() => setForm(null)} onSaved={() => { setForm(null); fetchConges(); }}>
          <FormField label="Date de début" type="date" value={form.dateDebut?.split('T')[0]} onChange={(e) => setForm({ ...form, dateDebut: e.target.value })} required />
          <FormField label="Date de fin" type="date" value={form.dateFin?.split('T')[0]} onChange={(e) => setForm({ ...form, dateFin: e.target.value })} required />
          <FormField label="Motif" value={form.motif} onChange={(e) => setForm({ ...form, motif: e.target.value })} required />
        </Formulaire>
      )}
      <div className="card">
        {['tous', 'en_attente', 'accepte', 'refuse'].map((statut) => (
          <button key={statut} className={statutActif === statut ? 'btn-primary' : 'btn'} onClick={() => setStatutActif(statut)}>{statut.split('_').join(' ')}</button>
        ))}
        <table>
          <thead>
            <tr>
              <th>Employé</th>
              <th>Période</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {congesFiltres.map((conge) => (
              <tr key={conge._id}>
                <td><Personne personne={conge.employe} detail={conge.motif} /></td>
                <td>{new Date(conge.dateDebut).toLocaleDateString('fr-FR')} - {new Date(conge.dateFin).toLocaleDateString('fr-FR')}</td>
                <td><span className={`badge ${conge.statut}`}>{conge.statut.split('_').join(' ')}</span></td>
                <td>
                  {conge.statut === 'en_attente' && estAdmin && <Decision url={`/conges/${conge._id}/statut`} onSaved={fetchConges} />}
                  {conge.statut === 'en_attente' && !estAdmin && <Actions url={`/conges/${conge._id}`} onEdit={() => setForm(conge)} onDeleted={fetchConges} />}
                  {conge.statut !== 'en_attente' && estAdmin && <Actions url={`/conges/${conge._id}`} onDeleted={fetchConges} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
