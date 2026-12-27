import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';
import Formulaire from '../components/Formulaire';
import FormField from '../components/FormField';
import Actions from '../components/Actions';
import Decision from '../components/Decision';
import Personne from '../components/Personne';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departements, setDepartements] = useState([]);
  const [form, setForm] = useState(null); 
  const [departementActif, setDepartementActif] = useState('Tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  async function fetchData() {
    try {
      const resUsers = await api.get('/users');
      const resDepartements = await api.get('/departements');
      setEmployees(resUsers.data);
      setDepartements(resDepartements.data);
    } catch (err) {
      setError('Impossible de charger les employés.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []); 
  if (loading) return <p>Chargement des employés...</p>;
  if (error) return <p className="erreur">{error}</p>;
  const employesFiltres = employees.filter((e) => departementActif === 'Tous' || e.departement?._id === departementActif);
  const preparer = (employe) => ({ ...employe, departement: employe.departement?._id });
  const options = departements.map((d) => <option key={d._id} value={d._id}>{d.nom}</option>);

  return (
    <div>
      <Header sousTitre="Employés " />
      <button className="btn-primary btn-ajouter" onClick={() => setForm({})}>+ Ajouter un employé</button>
      {form && (
        <Formulaire titre="Employé" url="/users" form={form} onCancel={() => setForm(null)} onSaved={() => { setForm(null); fetchData(); }}>
          <FormField label="Nom" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
          <FormField label="Prénom" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} required />
          <FormField label="E-mail (prenom.nom@proxym-it.com)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          {!form._id && <FormField label="Mot de passe" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />}
          <FormField label="Téléphone" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
          <FormField label="Adresse" value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} />
          <FormField label="Poste" value={form.poste} onChange={(e) => setForm({ ...form, poste: e.target.value })} />
          <FormField label="Date d'embauche" type="date" value={form.dateEmbauche?.split('T')[0]} onChange={(e) => setForm({ ...form, dateEmbauche: e.target.value })} />
          <FormField label="Salaire de base (DT)" type="number" value={form.salaireBase} onChange={(e) => setForm({ ...form, salaireBase: e.target.value })} />
          <FormField label="Département" type="select" value={form.departement} onChange={(e) => setForm({ ...form, departement: e.target.value })}>{options}</FormField>
        </Formulaire>
      )}
      <div className="card">
        <select value={departementActif} onChange={(e) => setDepartementActif(e.target.value)}><option value="Tous">Tous les départements</option>{options}</select>
        <table>
          <thead><tr><th>Employé</th><th>Email</th><th>Téléphone</th><th>Département</th><th>Rôle / Compte</th><th>Actions</th></tr></thead>
          <tbody>
            {employesFiltres.map((employe) => (
              <tr key={employe._id}>
                <td><Personne personne={employe} detail={employe.poste || 'Collaborateur'} /></td>
                <td>{employe.email}</td>
                <td>{employe.telephone || '-'}</td>
                <td>{employe.departement?.nom || '-'}</td>
                <td><span className={`badge ${employe.role}`}>{employe.role}</span> <span className={`badge ${employe.statut}`}>{employe.statut.split('_').join(' ')}</span></td>
                <td>
                  {employe.statut === 'en_attente' && <Decision url={`/users/${employe._id}`} donnees={preparer(employe)} onSaved={fetchData} />}
                  {employe.statut !== 'en_attente' && employe.role !== 'admin' && <Actions url={`/users/${employe._id}`} onEdit={() => setForm(preparer(employe))} onDeleted={fetchData} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <small>Affichage de {employesFiltres.length} sur {employees.length} employés</small>
      </div>
    </div>
  );
}
