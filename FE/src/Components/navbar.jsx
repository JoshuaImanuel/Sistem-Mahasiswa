// src/Components/navbar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-indigo-600 shadow-lg text-white">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
        
        {/* Judul Website (Klik untuk kembali ke Dashboard) */}
        <h1 
          onClick={() => navigate('/')} 
          className="text-xl font-bold cursor-pointer hover:text-indigo-200 transition-colors"
        >
          Sistem Mahasiswa
        </h1>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          
          {/* Tombol Dashboard (BARU) - Arahkan ke '/' */}
          <button 
            onClick={() => navigate('/')}
            className="hover:text-indigo-200 font-medium transition-colors"
          >
            Dashboard
          </button>

          {/* Tombol Data Mahasiswa - DIBERBAIKI: Arahkan ke '/data' */}
          <button 
            onClick={() => navigate('/data')}
            className="hover:text-indigo-200 font-medium transition-colors"
          >
            Data Mahasiswa
          </button>

          {/* Tombol Tambah Data - Tetap ke '/input' */}
          <button 
            onClick={() => navigate('/input')}
            className="bg-white text-indigo-600 px-4 py-2 rounded font-bold hover:bg-gray-100 transition-colors"
          >
            Tambah Data
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;