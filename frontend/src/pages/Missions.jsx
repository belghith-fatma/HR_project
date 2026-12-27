import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Header from '../components/Header';
import Formulaire from '../components/Formulaire';
import FormField from '../components/FormField';
import Actions from '../components/Actions';

export default function Missions() {
  const estAdmin = useSelector((state) => state.auth.user.role) === 'admin';
  const [missions, setMissions] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(null);
  const [statutActif, setStatutActif] = useState('tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      const res = await api.get('/missions');
      setMissions(res.data);
      if (estAdmin) {
        const resUsers = await api.get('/users');
        setEmployees(resUsers.data.filter((user) => user.role === 'employe' && user.statut === 'accepte'));
      }
    } catch (err) {
      setError('Impossible de charger les missions.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []); 
  if (loading) return <p>Chargement des missions...</p>;
  if (error) return <p className="erreur">{error}</p>;
  const missionsFiltrees = missions.filter((mission) => statutActif === 'tous' || mission.statut === statutActif);
  const estChoisi = (id) => form.employes.filter((item) => item === id).length > 0;
  const choisir = (id) => setForm({ ...form, employes: estChoisi(id) ? form.employes.filter((item) => item !== id) : [...form.employes, id] });

  return (
    <div>
      <Header sousTitre="Missions" />
      {estAdmin && <button className="btn-primary btn-ajouter" onClick={() => setForm({ statut: 'en_attente', employes: [] })}>+ Ajouter une mission</button>}
      {form && (
        <Formulaire titre="Mission" url="/missions" form={form} onCancel={() => setForm(null)} onSaved={() => { setForm(null); fetchData(); }}>
          <FormField label="Titre" value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} required />
          <FormField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <FormField label="Date de début" type="date" value={form.dateDebut?.split('T')[0]} onChange={(e) => setForm({ ...form, dateDebut: e.target.value })} required />
          <FormField label="Date de fin" type="date" value={form.dateFin?.split('T')[0]} onChange={(e) => setForm({ ...form, dateFin: e.target.value })} required />
          <FormField label="Statut" type="select" value={form.statut} onChange={(e) => setForm({ ...form, statut: e.target.value })} required>
            <option value="en_attente">En attente</option><option value="en_cours">En cours</option><option value="terminee">Terminée</option>
          </FormField>
          <div>
            {employees.map((e) => <label key={e._id} className="choix"><input type="checkbox" checked={estChoisi(e._id)} onChange={() => choisir(e._id)} /> {e.prenom} {e.nom}</label>)}
          </div>
        </Formulaire>
      )}
      <div className="card">
        {['tous', 'en_attente', 'en_cours', 'terminee'].map((statut) => (
          <button key={statut} className={statutActif === statut ? 'btn-primary' : 'btn'} onClick={() => setStatutActif(statut)}>{statut.split('_').join(' ')}</button>
        ))}
        <table>
          <thead><tr><th>Mission</th><th>Période</th><th>Équipe</th><th>Statut</th>{estAdmin && <th>Actions</th>}</tr></thead>
          <tbody>
            {missionsFiltrees.map((mission) => (
              <tr key={mission._id}>
                <td><strong>{mission.titre}</strong><small>{mission.description}</small></td>
                <td>{new Date(mission.dateDebut).toLocaleDateString('fr-FR')} - {new Date(mission.dateFin).toLocaleDateString('fr-FR')}</td>
                <td>{mission.employes.map((e) => e.prenom + ' ' + e.nom).join(', ') || '-'}</td>
                <td><span className={`badge ${mission.statut}`}>{mission.statut.split('_').join(' ')}</span></td>
                {estAdmin && <td><Actions url={`/missions/${mission._id}`} onEdit={() => setForm({ ...mission, employes: mission.employes.map((e) => e._id) })} onDeleted={fetchData} /></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
