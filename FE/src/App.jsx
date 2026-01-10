// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Tampilkan from './Pages/Tampilkan';
import Input from './Pages/Input';
import Edit from './Pages/Edit';
import ByID from './Pages/ByID';

const App = () => {
  const [dataMahasiswa, setDataMahasiswa] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const navigate = useNavigate();
  
  // Pastikan URL ini sesuai dengan lokasi folder backend di XAMPP/htdocs Anda
  const BASE_URL = 'http://localhost/pweb/BE';

  // --- 1. READ (Ambil Semua Data) ---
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
      console.error("Gagal ambil data:", error);
      setDataMahasiswa([]);
    }
  };

  useEffect(() => {
    ambilData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- [BARU] FUNGSI PENCARIAN (Untuk Tabel) ---
  const cariData = async (keyword) => {
    // 1. Jika input kosong, kembalikan ke "Ambil Semua Data"
    if (!keyword || keyword.trim() === '') {
      ambilData();
      return;
    }

    try {
      // 2. Tentukan URL (Saat ini logika khusus ID)
      // Pastikan backend read_by_id.php mendukung parameter ?id=...
      const url = `${BASE_URL}/read_by_id.php?id=${keyword}`;

      const response = await fetch(url);
      
      // Jika data tidak ditemukan (biasanya 404), kosongkan tabel
      if (response.status === 404) {
        setDataMahasiswa([]);
        return;
      }

      const result = await response.json();

      // 3. Update State Tabel
      if (result.status === 'success' && result.data) {
        // PENTING: Bungkus data object menjadi array agar Tabel.jsx bisa merender (.map)
        const dataArray = Array.isArray(result.data) ? result.data : [result.data];
        setDataMahasiswa(dataArray);
      } else {
        setDataMahasiswa([]);
      }

    } catch (error) {
      console.error("Error saat mencari:", error);
      setDataMahasiswa([]); // Kosongkan tabel jika error koneksi
    }
  };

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

  // --- 5. READ BY ID (Untuk Halaman Detail / View) ---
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
          // Refresh data (bisa panggil ambilData atau cariData tergantung kondisi)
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
        navigate('/'); 
      } else {
        alert('Gagal update: ' + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <MainLayout>
      <Routes>
        {/* Rute 1: Halaman Tabel */}
        <Route 
          path="/" 
          element={
            <Tampilkan 
              data={dataMahasiswa} 
              hapusData={hapusData} 
              onSearch={cariData} // <--- PROPS BARU: Sambungkan fungsi pencarian ke sini
            />
          } 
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