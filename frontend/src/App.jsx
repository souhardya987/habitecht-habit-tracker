
import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const token = localStorage.getItem('token');

  return (
    // Set the global style for the app
    <div className="bg-black text-slate-100 min-h-screen font-sans">
      <Navbar />
      <main className="container mx-auto max-w-3xl p-4">
        <Routes>
          <Route 
            path="/" 
            element={token ? <Dashboard /> : <Navigate to="/login" />} 
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;