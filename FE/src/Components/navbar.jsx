// src/Components/navbar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Pake ini

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-indigo-600 shadow-lg text-white">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
        <h1 className="text-xl font-bold">Sistem Mahasiswa</h1>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={() => navigate('/')}
            className="hover:text-indigo-200"
          >
            Data Mahasiswa
          </button>
          <button 
            onClick={() => navigate('/input')}
            className="bg-white text-indigo-600 px-4 py-2 rounded font-bold"
          >
            Tambah Data
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;