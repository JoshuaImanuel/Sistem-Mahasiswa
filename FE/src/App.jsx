// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom'; // Import Router
import MainLayout from './Layout/MainLayout';
import Tampilkan from './Pages/Tampilkan';
import Input from './Pages/Input';
import Edit from './Pages/Edit'; // Import halaman baru
import ByID from './Pages/ByID';

const App = () => {
  const [dataMahasiswa, setDataMahasiswa] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const navigate = useNavigate(); // pindah halaman
  const BASE_URL = 'http://localhost/pweb/BE';

  // --- 1. READ ---
  const ambilData = async () => {
    try {
      const response = await fetch(`${BASE_URL}/read.php`);
      const result = await response.json();
      if (result.status === 'success' && Array.isArray(result.data)) {
        setDataMahasiswa(result.data);
      } else {
        setDataMahasiswa([]);
      }
    } catch (error) {
      console.error("Gagal data:", error);
    }
  };

  useEffect(() => {
    ambilData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- 2. CREATE ---
  const tambahData = async (formInput) => {
    try {
      const formData = new FormData();
      formData.append('npm', formInput.npm);
      formData.append('nama', formInput.nama);
      formData.append('kelas', formInput.kelas);

      const response = await fetch(`${BASE_URL}/create.php`, {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();
      
      if (result.status === 'success') {
        ambilData();
        navigate('/'); // Pindah ke halaman tabel (Home)
      } else {
        alert('Gagal: ' + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // --- 5. READ BY ID (centralized in App) ---
  const getById = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/read_by_id.php?id=${id}`);
      const result = await response.json();
      if (result.status === 'success') {
        setSelectedRecord(result.data);
        return { success: true, data: result.data };
      }
      setSelectedRecord(null);
      return { success: false, message: result.message };
    } catch (error) {
      console.error('Error getById:', error);
      setSelectedRecord(null);
      return { success: false, message: 'Gagal menghubungi server' };
    }
  };

  // --- 3. DELETE ---
  const hapusData = async (id) => {
    if (window.confirm('Yakin hapus?')) {
      try {
        const response = await fetch(`${BASE_URL}/delete.php?id=${id}`, {
          method: 'DELETE',
        });
        const result = await response.json();
        if (result.status === 'success') {
          ambilData();
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  // --- 4. UPDATE ---
  const simpanEdit = async (formInput) => {
    try {
      const response = await fetch(`${BASE_URL}/update.php?id=${formInput.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formInput),
      });
      const result = await response.json();
      
      if (result.status === 'success') {
        ambilData();
        navigate('/'); // Pindah ke halaman tabel (Home)
      } else {
        alert('Gagal update: ' + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // 5. Read by ID handled in ByID.jsx

  return (
    <MainLayout>
      <Routes>
        {/* Rute 1: Halaman Tabel */}
        <Route 
          path="/" 
          element={<Tampilkan data={dataMahasiswa} hapusData={hapusData} fetchById={getById} />} 
        />
        
        {/* Rute 2: Halaman Tambah */}
        <Route 
          path="/input" 
          element={<Input tambahData={tambahData} />} 
        />

        {/* Rute 3: Halaman Edit */}
        <Route 
          path="/edit" 
          element={<Edit simpanEdit={simpanEdit} />} 
        />

        {/* Rute 4: Halaman View by ID */}
        <Route
          path="/view/:id"
          element={<ByID selectedRecord={selectedRecord} fetchById={getById} />}
        />
      </Routes>
    </MainLayout>
  );
};

export default App;