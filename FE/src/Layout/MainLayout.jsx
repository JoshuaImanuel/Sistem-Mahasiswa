// src/Layout/MainLayout.jsx
import React from 'react';
import Navbar from '../Components/navbar'; // Sesuaikan huruf besar/kecil file Anda
import Footer from '../Components/footer'; // Import footer yang sudah Anda punya

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      {/* Navbar di paling atas */}
      <Navbar />

      {/* Konten Utama (Tengah) */}
      <main className="flex-grow w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      {/* Footer di paling bawah */}
      <Footer />
    </div>
  );
};

export default MainLayout;