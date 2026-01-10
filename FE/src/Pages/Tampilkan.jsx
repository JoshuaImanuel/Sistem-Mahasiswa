// src/Pages/Tampilkan.jsx
import React, { useState } from 'react';
import Tabel from '../Components/Tabel';

// Menerima props 'onSearch' yang dikirim dari App.jsx
const Tampilkan = ({ data, hapusData, onSearch }) => {
  const [keyword, setKeyword] = useState('');

  const handleSearch = (e) => {
    e.preventDefault(); // Mencegah reload halaman saat enter
    
    // Panggil fungsi cariData milik App.jsx
    // Ini akan memicu App.jsx untuk mengambil data baru dan mengupdate tabel
    if (onSearch) {
      onSearch(keyword); 
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h2 className="text-2xl font-bold text-gray-800">
          Daftar Mahasiswa
        </h2>
      </div>

      {/* Form Pencarian */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Cari ID (Angka)..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="border border-gray-300 p-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
        />
        <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded font-medium transition-colors shadow-sm"
        >
          Cari
        </button>
      </form>

      {/* Tabel: Hanya menampilkan data yang diterima dari props */}
      <Tabel 
        data={data} 
        hapusData={hapusData} 
      />
    </div>
  );
};

export default Tampilkan;