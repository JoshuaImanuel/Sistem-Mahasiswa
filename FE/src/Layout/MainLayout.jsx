import React from 'react';
// Pastikan nama file ini sesuai persis (besar/kecil hurufnya)
import Navbar from '../Components/navbar'; 
import Footer from '../Components/footer'; 

const MainLayout = ({ children, setHalaman }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      {/* Navbar di atas */}
      <Navbar setHalaman={setHalaman} />
      
      {/* Konten Halaman (Berubah-ubah) */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer di bawah */}
      <Footer />
    </div>
  );
};

export default MainLayout;