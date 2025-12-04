import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaClipboardList } from 'react-icons/fa'; // 🧩 Font Awesome icon

function AdminResults() {
  const AdminName = localStorage.getItem('AdminName') || 'Admin';
  const navigate = useNavigate();

  const handleAdminView = () => {
    navigate('/AdminSearchEvaluation'); // Make sure this route exists
  };

  return (
    <div className="container py-5">
      <h4 className="mb-4 fw-bold">Welcome {AdminName}</h4>

      <div
        className="d-flex justify-content-center align-items-center bg-light rounded shadow-sm"
        style={{ height: '200px', cursor: 'pointer' }}
        onClick={handleAdminView}
      >
        <div className="text-center">
          <FaClipboardList size={40} color="#343a40" />
          <p className="mt-2 fw-semibold">Results</p>
        </div>
      </div>
    </div>
  );
}

export default AdminResults;
