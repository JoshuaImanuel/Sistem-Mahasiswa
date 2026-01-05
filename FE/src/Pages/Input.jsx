// src/Pages/Input.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../Components/FormInput';

const Input = ({ tambahData }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        Tambah Mahasiswa Baru
      </h2>
      <FormInput 
        tambahData={tambahData}
        batalEdit={() => navigate('/')} 
      />
    </div>
  );
};

export default Input;