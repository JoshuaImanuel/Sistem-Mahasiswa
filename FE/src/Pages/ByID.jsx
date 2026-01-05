import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const ByID = ({ selectedRecord, fetchById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchById = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost/pweb/BE/read_by_id.php?id=${id}`);
        const json = await res.json();
        if (json.status === 'success') {
          setRecord(json.data);
          setError(null);
        } else {
          setError(json.message || 'Data tidak ditemukan');
          setRecord(null);
        }
      } catch {
        setError('Gagal mengambil data');
        setRecord(null);
      } finally {
        setLoading(false);
      }
    };
    // If App passed selectedRecord prop and matches id, use it
    if (selectedRecord && selectedRecord.id && String(selectedRecord.id) === String(id)) {
      setRecord(selectedRecord);
      setLoading(false);
      setError(null);
      return;
    }

    // If navigation state has record, use it
    if (location.state && location.state.record) {
      setRecord(location.state.record);
      setLoading(false);
      setError(null);
      return;
    }

    // Otherwise fallback to fetch via fetchById prop if provided
    if (fetchById && id) {
      (async () => {
        const res = await fetchById(id);
        if (res.success) {
          setRecord(res.data);
          setError(null);
        } else {
          setRecord(null);
          setError(res.message || 'Data tidak ditemukan');
        }
        setLoading(false);
      })();
      return;
    }

    if (id) {
      // final fallback: direct fetch
      const fetchByIdDirect = async () => {
        try {
          setLoading(true);
          const res = await fetch(`http://localhost/pweb/BE/read_by_id.php?id=${id}`);
          const json = await res.json();
          if (json.status === 'success') {
            setRecord(json.data);
            setError(null);
          } else {
            setError(json.message || 'Data tidak ditemukan');
            setRecord(null);
          }
        } catch {
          setError('Gagal mengambil data');
          setRecord(null);
        } finally {
          setLoading(false);
        }
      };
      fetchByIdDirect();
    }
  }, [id]);

  return (
    <div className="max-w-lg mx-auto bg-white p-4 rounded shadow">
      <button onClick={() => navigate(-1)} className="mb-3 text-sm text-indigo-600">&larr; Kembali</button>

      {loading && <p>Memuat...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {record && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold">Detail Mahasiswa</h2>
          {Object.entries(record).map(([key, value]) => (
            <div className="flex justify-between" key={key}>
              <span className="font-medium">{key.replace(/_/g, ' ').toUpperCase()}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ByID;
