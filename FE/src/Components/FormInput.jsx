import React, { useState, useEffect } from 'react';

const FormInput = ({ tambahData, dataEdit, simpanEdit, batalEdit }) => {
  const [form, setForm] = useState({ npm: '', nama: '', kelas: '' });

  // Mengisi form jika ada dataEdit
  useEffect(() => {
    if (dataEdit) {
      setForm({
        id: dataEdit.id,
        npm: dataEdit.npm,
        nama: dataEdit.nama,
        kelas: dataEdit.kelas
      });
    } else {
      setForm({ npm: '', nama: '', kelas: '' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dataEdit) {
      simpanEdit(form);
    } else {
      tambahData(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-gray-700 font-medium mb-1">NPM</label>
        <input 
          type="text" name="npm" value={form.npm} onChange={handleChange} required 
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-700 font-medium mb-1">Nama</label>
        <input 
          type="text" name="nama" value={form.nama} onChange={handleChange} required 
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-700 font-medium mb-1">Kelas</label>
        <input 
          type="text" name="kelas" value={form.kelas} onChange={handleChange} required 
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button type="submit" className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition">
          {dataEdit ? 'Simpan Perubahan' : 'Simpan Data'}
        </button>
        {dataEdit && (
          <button 
            type="button" onClick={batalEdit} 
            className="w-full sm:flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 rounded font-semibold transition"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
};

export default FormInput;