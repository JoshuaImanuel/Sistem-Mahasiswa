import React from 'react';

const Modal = ({ isOpen, type, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm mx-4 transform transition-all scale-100 p-6">
        
        {/* Header / Judul */}
        <h3 className={`text-lg font-bold mb-2 ${type === 'danger' ? 'text-red-600' : 'text-green-600'}`}>
          {title}
        </h3>
        
        {/* Pesan */}
        <p className="text-gray-600 mb-6">{message}</p>
        
        {/* Tombol Aksi */}
        <div className="flex justify-end gap-3">
          {type === 'confirm' || type === 'danger' ? (
            <>
              <button 
                onClick={onCancel}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors font-medium"
              >
                Batal
              </button>
              <button 
                onClick={onConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-medium"
              >
                Ya, Hapus
              </button>
            </>
          ) : (
            <button 
              onClick={onConfirm} // Untuk tipe alert/success
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors font-medium"
            >
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;