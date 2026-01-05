// src/Pages/Edit.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FormInput from '../Components/FormInput';

const Edit = ({ simpanEdit }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Menerima data yang dikirim dari tombol Edit di Tabel
  const dataEdit = location.state?.dataEdit || null;

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        Edit Data Mahasiswa
      </h2>
      
      <FormInput 
        dataEdit={dataEdit}
        simpanEdit={simpanEdit}
        // Tombol batal kembali ke menu utama
        batalEdit={() => navigate('/')} 
      />
    </div>
  );
};

export default Edit;