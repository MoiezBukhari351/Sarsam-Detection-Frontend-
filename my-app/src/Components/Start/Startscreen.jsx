import React from 'react';
import bookicon from '../../assets/download.png';
import teacherlogo from '../../assets/teacherlogo.jpg';
import { useNavigate } from 'react-router-dom';
import './Startscreen.css'; // custom styles

function Startscreen() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/Accounts');
  };

  return (
    <div className="startscreen-container d-flex align-items-center justify-content-center">
      <div className="startscreen-card text-center rounded shadow ps-10">

        <div className="position-relative">
          <img src={teacherlogo} alt="Background" className="teacher-logo w-100 rounded-top" />
          <img src={bookicon} alt="Book Icon" className="book-icon rounded-circle" />
        </div>
        <h2 className='heading mt-4'>Let's start your <br />Teacher Evaluation!</h2>
        <button className="button" onClick={handleStart}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default Startscreen;
