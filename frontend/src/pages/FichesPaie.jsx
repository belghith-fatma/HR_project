import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Header from '../components/Header';
import Formulaire from '../components/Formulaire';
import FormField from '../components/FormField';
import Actions from '../components/Actions';
import Personne from '../components/Personne';

export default function FichesPaie() {
  const estAdmin = useSelector((state) => state.auth.user.role) === 'admin';
  const [fiches, setFiches] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      const res = await api.get('/fiches-paie');
      setFiches(res.data);
      if (estAdmin) {
        const resUsers = await api.get('/users');
        setEmployees(resUsers.data.filter((user) => user.role === 'employe' && user.statut === 'accepte'));
      }
    } catch (err) {
      setError('Impossible de charger les fiches de paie.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []); 

  if (loading) return <p>Chargement des fiches de paie...</p>;
  if (error) return <p className="erreur">{error}</p>;

  return (
    <div>
      <Header sousTitre="Fiches de paie" />
      {estAdmin && <button className="btn-primary btn-ajouter" onClick={() => setForm({ annee: 2026 })}>+ Créer une fiche</button>}
      {form && (
        <Formulaire titre="Fiche de paie" url="/fiches-paie" form={form} onCancel={() => setForm(null)} onSaved={() => { setForm(null); fetchData(); }}>
          {!form._id && (
            <FormField label="Employé" type="select" value={form.employe} onChange={(e) => setForm({ ...form, employe: e.target.value })} required>
              {employees.map((e) => <option key={e._id} value={e._id}>{e.prenom} {e.nom}</option>)}
            </FormField>
          )}
          <FormField label="Mois (1 à 12)" type="number" value={form.mois} onChange={(e) => setForm({ ...form, mois: e.target.value })} required />
          <FormField label="Année" type="number" value={form.annee} onChange={(e) => setForm({ ...form, annee: e.target.value })} required />
          <FormField label="Salaire de base (DT)" type="number" value={form.salaireBase} onChange={(e) => setForm({ ...form, salaireBase: e.target.value })} required />
          <FormField label="Primes (DT)" type="number" value={form.primes} onChange={(e) => setForm({ ...form, primes: e.target.value })} />
          <FormField label="Retenues (DT)" type="number" value={form.retenues} onChange={(e) => setForm({ ...form, retenues: e.target.value })} />
        </Formulaire>
      )}
      <div className="card">
        {fiches.length === 0 && <p>Aucune fiche de paie.</p>}
        <table>
          <thead><tr><th>Employé</th><th>Période</th><th>Base</th><th>Primes</th><th>Retenues</th><th>Net</th>{estAdmin && <th>Actions</th>}</tr></thead>
          <tbody>
            {fiches.map((fiche) => (
              <tr key={fiche._id}>
                <td><Personne personne={fiche.employe} detail={fiche.employe?.email} /></td>
                <td>{fiche.mois}/{fiche.annee}</td>
                <td>{fiche.salaireBase} DT</td>
                <td>{fiche.primes} DT</td>
                <td>{fiche.retenues} DT</td>
                <td><strong>{fiche.salaireNet} DT</strong></td>
                {estAdmin && <td><Actions url={`/fiches-paie/${fiche._id}`} onEdit={() => setForm(fiche)} onDeleted={fetchData} /></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
