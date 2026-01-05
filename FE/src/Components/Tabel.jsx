// src/Components/Tabel.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import

const Tabel = ({ data, hapusData }) => {
  const navigate = useNavigate();

  const handleEdit = (mhs) => {
    // Pindah ke halaman edit dan data mahasiswa
    navigate('/edit', { state: { dataEdit: mhs } });
  };

  return (
    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200 responsive-table">
      <table className="min-w-full bg-white w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="py-3 px-4 text-left border-b">ID</th>
            <th className="py-3 px-4 text-left border-b">NPM</th>
            <th className="py-3 px-4 text-left border-b">Nama</th>
            <th className="py-3 px-4 text-left border-b">Kelas</th>
            <th className="py-3 px-4 text-center border-b">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data && data.length > 0 ? (
            data.map((mhs) => (
              <tr key={mhs.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 font-mono text-sm text-gray-700" data-label="ID">{mhs.id}</td>
                <td className="py-3 px-4" data-label="NPM">{mhs.npm}</td>
                <td className="py-3 px-4" data-label="Nama">{mhs.nama}</td>
                <td className="py-3 px-4" data-label="Kelas">{mhs.kelas}</td>
                <td className="py-3 px-4 text-center space-x-2" data-label="Aksi">
                  <div className="flex justify-center gap-2 flex-wrap">
                    <button 
                      onClick={() => navigate(`/view/${mhs.id}`)} 
                      className="bg-indigo-600 text-white px-3 py-1 rounded text-xs font-bold"
                    >
                      LIHAT
                    </button>
                    <button 
                      onClick={() => handleEdit(mhs)} 
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-xs font-bold"
                    >
                      EDIT
                    </button>
                    <button 
                      onClick={() => hapusData(mhs.id)} 
                      className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold"
                    >
                      HAPUS
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-6">Kosong.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Tabel;