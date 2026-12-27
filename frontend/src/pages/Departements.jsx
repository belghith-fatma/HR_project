import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';
import Formulaire from '../components/Formulaire';
import FormField from '../components/FormField';
import Actions from '../components/Actions';

export default function Departements() {
  const [departements, setDepartements] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      const resDepartements = await api.get('/departements');
      const resUsers = await api.get('/users');
      setDepartements(resDepartements.data);
      setEmployees(resUsers.data);
    } catch (err) {
      setError('Impossible de charger les départements.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []); 

  if (loading) return <p>Chargement des départements...</p>;
  if (error) return <p className="erreur">{error}</p>;

  const compter = (id) => employees.filter((employe) => employe.departement?._id === id).length;

  return (
    <div>
      <Header sousTitre="Départements" />
      <button className="btn-primary btn-ajouter" onClick={() => setForm({})}>+ Ajouter un département</button>
      {form && (
        <Formulaire titre="Département" url="/departements" form={form} onCancel={() => setForm(null)} onSaved={() => { setForm(null); fetchData(); }}>
          <FormField label="Nom du département" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
          <FormField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Formulaire>
      )}
      <div className="card">
        {departements.length === 0 && <p>Aucun département.</p>}
        <table>
          <thead><tr><th>Département</th><th>Description</th><th>Employés</th><th>Actions</th></tr></thead>
          <tbody>
            {departements.map((departement) => (
              <tr key={departement._id}>
                <td><strong>{departement.nom}</strong></td>
                <td>{departement.description || '-'}</td>
                <td>{compter(departement._id)}</td>
                <td><Actions url={`/departements/${departement._id}`} onEdit={() => setForm(departement)} onDeleted={fetchData} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
