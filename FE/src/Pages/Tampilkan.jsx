import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabel from '../Components/Tabel';

const Tampilkan = ({ data, hapusData, mulaiEdit }) => {
  const [searchId, setSearchId] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError(null);
    if (!searchId) {
      setError('Masukkan ID terlebih dahulu');
      return;
    }
    if (!/^[0-9]+$/.test(searchId)) {
      setError('ID harus berupa angka');
      return;
    }

    try {
      // Use fetch function provided by App (centralized)
      const res = await fetchById(searchId);
      if (res.success) {
        navigate(`/view/${searchId}`);
      } else {
        setError(res.message || 'Data tidak ditemukan');
      }
    } catch (err) {
      setError('Gagal menghubungi server');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
        Daftar Mahasiswa
      </h2>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Cari by ID..."
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="border p-2 rounded w-40"
        />
        <button className="bg-indigo-600 text-white px-3 py-2 rounded">Cari</button>
        {error && <p className="text-red-600 ml-3">{error}</p>}
      </form>

      <Tabel 
        data={data} 
        hapusData={hapusData} 
        mulaiEdit={mulaiEdit} 
      />
    </div>
  );
};

export default Tampilkan;