// src/Components/Tabel.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Tabel = ({ data, hapusData }) => {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState(null);

  const handleEdit = (mhs) => {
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
              <React.Fragment key={mhs.id}>
                <tr
                  className="hover:bg-gray-50 transition-colors"
                  onMouseEnter={() => setHoveredId(mhs.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === mhs.id ? null : prev))}
                  onClick={() => setHoveredId((prev) => (prev === mhs.id ? null : mhs.id))}
                >
                  <td className="py-3 px-4 font-mono text-sm text-gray-700">{mhs.id}</td>
                  <td className="py-3 px-4 text-gray-600">{mhs.npm}</td>
                  
                  {/* Kolom Nama sebagai Link */}
                  <td className="py-3 px-4">
                    <Link 
                      to={`/view/${mhs.id}`}
                      className="font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                      title="Klik untuk melihat detail"
                    >
                      {mhs.nama}
                    </Link>
                  </td>

                  <td className="py-3 px-4 text-gray-600">{mhs.kelas}</td>
                  
                  <td className="py-3 px-4 text-center space-x-2">
                    <div className="flex justify-center gap-2 flex-wrap">
                      <button 
                        onClick={() => handleEdit(mhs)} 
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                      >
                        EDIT
                      </button>
                      <button 
                        onClick={() => hapusData(mhs.id)} 
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                      >
                        HAPUS
                      </button>
                    </div>
                  </td>
                </tr>

                {/* --- BAGIAN YANG DIPERBAIKI --- */}
                {/* Menampilkan detail dalam satu kotak penuh (tidak terpisah) */}
                {hoveredId === mhs.id && (
                  <tr className="bg-gray-50">
                    <td colSpan="5" className="p-4 border-b">
                      <div className="bg-white border p-4 rounded shadow-sm">
                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 border-b pb-2">
                          Detail Informasi Lengkap
                        </h4>
                        
                        {/* Menggunakan Grid 4 kolom agar data berjejer rapi ke samping */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="block text-gray-400 text-xs">NAMA LENGKAP</span>
                            <span className="font-medium text-gray-800">{mhs.nama}</span>
                          </div>
                          <div>
                            <span className="block text-gray-400 text-xs">NOMOR POKOK (NPM)</span>
                            <span className="font-medium text-gray-800">{mhs.npm}</span>
                          </div>
                          <div>
                            <span className="block text-gray-400 text-xs">KELAS</span>
                            <span className="font-medium text-gray-800">{mhs.kelas}</span>
                          </div>
                          <div>
                            <span className="block text-gray-400 text-xs">SYSTEM ID</span>
                            <span className="font-mono text-gray-800">{mhs.id}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
                {/* ------------------------------- */}

              </React.Fragment>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-8 text-gray-500 italic">
                Data tidak ditemukan.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Tabel;