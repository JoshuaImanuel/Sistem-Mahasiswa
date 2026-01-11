import React from 'react';

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full">
      {/* Container Utama (Background Abu-abu di Tengah) */}
      <div className="bg-gray-100 w-full max-w-4xl p-10 rounded-xl flex flex-col items-center shadow-sm">
        
        {/* Foto Profil */}
        <div className="bg-white p-2 rounded-lg shadow-md mb-6">
          {/* Pastikan file profil.jpg ada di folder public Anda */}
          <img 
            src="/profil.jpg" 
            alt="Foto Profil" 
            className="w-48 h-64 object-cover rounded"
          />
        </div>

        {/* Kotak Nama & Info */}
        <div className="bg-white px-10 py-6 rounded-lg shadow-md text-center min-w-[300px]">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Joshua Natanael Imanuel</h2>
          <div className="text-gray-600 font-medium space-y-1">
            <p>NPM : 50423663</p>
            <p>Kelas : 3IA20</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;