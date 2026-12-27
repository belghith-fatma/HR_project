import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import Personne from './Personne';
import logo from '../assets/proxym_logo.png';

export default function Sidebar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const estAdmin = user?.role === 'admin';

  const classeLien = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <nav className="sidebar">
      <img src={logo} alt="Proxym" />
      <NavLink to={estAdmin ? '/admin' : '/employe'} className={classeLien}>Tableau de bord</NavLink>
      {estAdmin && <NavLink to="/employees" className={classeLien}>Employés</NavLink>}
      {estAdmin && <NavLink to="/departements" className={classeLien}>Départements</NavLink>}
      <NavLink to="/missions" className={classeLien}>Missions</NavLink>
      <NavLink to="/conges" className={classeLien}>Congés</NavLink>
      <NavLink to="/fiches-paie" className={classeLien}>Fiches de paie</NavLink>
      <NavLink to="/profile" className={classeLien}>Mon profil</NavLink>

      <Personne personne={user}  />
      <button className="btn-primary" onClick={() => { dispatch(logout()); navigate('/login'); }}>
        Déconnexion
      </button>
    </nav>
  );
}
