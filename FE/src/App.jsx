// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Tampilkan from './Pages/Tampilkan';
import Input from './Pages/Input';
import Edit from './Pages/Edit';
import ByID from './Pages/ByID';
import Modal from './Components/Modal'; 
import Dashboard from './Pages/Dashboard'; // [BARU] Import Halaman Dashboard

const App = () => {
  const [dataMahasiswa, setDataMahasiswa] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const navigate = useNavigate();
  
  // URL Backend
  const BASE_URL = 'http://localhost/pweb/BE';

  // --- STATE UNTUK MODAL POPUP ---
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'success', 
    title: '',
    message: '',
    onConfirm: null, 
  });

  // Fungsi untuk menutup modal
  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
  };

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

  const cariData = async (keyword) => {
    if (!keyword || keyword.trim() === '') {
      ambilData();
      return;
    }
    try {
      const url = `${BASE_URL}/read_by_id.php?id=${keyword}`;
      const response = await fetch(url);
      
      if (response.status === 404) {
        setDataMahasiswa([]);
        return;
      }

      const result = await response.json();

      if (result.status === 'success' && result.data) {
        const dataArray = Array.isArray(result.data) ? result.data : [result.data];
        setDataMahasiswa(dataArray);
      } else {
        setDataMahasiswa([]);
      }
    } catch (error) {
      console.error("Error saat mencari:", error);
      setDataMahasiswa([]);
    }
  };

  // --- 2. CREATE (DENGAN POPUP SUKSES) ---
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
        // Refresh data
        ambilData();
        // Arahkan ke halaman Tabel Data (bukan home lagi)
        navigate('/data'); 

        setModal({
          isOpen: true,
          type: 'success',
          title: 'Berhasil!',
          message: 'Data mahasiswa berhasil ditambahkan ke sistem.',
          onConfirm: closeModal 
        });

      } else {
        setModal({
            isOpen: true,
            type: 'danger',
            title: 'Gagal',
            message: result.message,
            onConfirm: closeModal
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setModal({
          isOpen: true,
          type: 'danger',
          title: 'Error Sistem',
          message: 'Terjadi kesalahan koneksi ke server.',
          onConfirm: closeModal
      });
    }
  };

  // --- 5. READ BY ID ---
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

  // --- 3. DELETE (DENGAN MODAL) ---
  const eksekusiHapus = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/delete.php?id=${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      
      if (result.status === 'success') {
        ambilData(); 
        closeModal(); 
        
        setTimeout(() => {
          setModal({
            isOpen: true,
            type: 'success',
            title: 'Terhapus',
            message: 'Data telah berhasil dihapus.',
            onConfirm: closeModal
          });
        }, 300);
      }
    } catch (error) {
      console.error("Error:", error);
      closeModal();
    }
  };

  const konfirmasiHapus = (id) => {
    setModal({
      isOpen: true,
      type: 'danger', 
      title: 'Konfirmasi Penghapusan',
      message: 'Apakah Anda yakin ingin menghapus data ini? Tindakan tidak bisa dibatalkan.',
      onConfirm: () => eksekusiHapus(id) 
    });
  };

  // --- 4. UPDATE (DENGAN POPUP SUKSES) ---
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
        // Arahkan ke halaman Tabel Data
        navigate('/data'); 
        
        setModal({
          isOpen: true,
          type: 'success',
          title: 'Update Berhasil',
          message: 'Data mahasiswa telah diperbarui.',
          onConfirm: closeModal
        });
      } else {
        setModal({
            isOpen: true,
            type: 'danger',
            title: 'Gagal Update',
            message: result.message,
            onConfirm: closeModal
        });
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <MainLayout>
      
      <Modal 
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        onConfirm={modal.onConfirm}
        onCancel={closeModal}
      />

      <Routes>
        {/* Rute 1: Dashboard / Home (Biodata) */}
        <Route 
            path="/" 
            element={<Dashboard />} 
        />

        {/* Rute 2: Halaman Tabel Data (Dipindah ke /data) */}
        <Route 
          path="/data" 
          element={
            <Tampilkan 
              data={dataMahasiswa} 
              hapusData={konfirmasiHapus} 
              onSearch={cariData}
            />
          } 
        />
        
        {/* Rute 3: Halaman Tambah */}
        <Route 
          path="/input" 
          element={<Input tambahData={tambahData} />} 
        />

        {/* Rute 4: Halaman Edit */}
        <Route 
          path="/edit" 
          element={<Edit simpanEdit={simpanEdit} />} 
        />

        {/* Rute 5: Halaman View by ID */}
        <Route
          path="/view/:id"
          element={<ByID selectedRecord={selectedRecord} fetchById={getById} />}
        />
      </Routes>
    </MainLayout>
  );
};

export default App;