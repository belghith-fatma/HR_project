import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardEmploye from './pages/DashboardEmploye';
import Employees from './pages/Employees';
import Departements from './pages/Departements';
import Missions from './pages/Missions';
import Conges from './pages/Conges';
import FichesPaie from './pages/FichesPaie';
import Profile from './pages/Profile';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<ProtectedRoute><RootLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/profile" replace />} />
        <Route path="admin" element={<ProtectedRoute role="admin"><DashboardAdmin /></ProtectedRoute>} />
        <Route path="employees" element={<ProtectedRoute role="admin"><Employees /></ProtectedRoute>} />
        <Route path="departements" element={<ProtectedRoute role="admin"><Departements /></ProtectedRoute>} />
        <Route path="employe" element={<ProtectedRoute role="employe"><DashboardEmploye /></ProtectedRoute>} />
        <Route path="missions" element={<Missions />} />
        <Route path="conges" element={<Conges />} />
        <Route path="fiches-paie" element={<FichesPaie />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
