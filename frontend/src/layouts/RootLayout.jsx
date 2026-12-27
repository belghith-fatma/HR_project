import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="container">
        <Outlet />
        <Footer />
      </main>
    </div>
  );
}
