import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Submission() {
  const navigate = useNavigate();

  const nextTeacher = () => {
    navigate('/StudentDashboard');
  };

  const exitMain = () => {
    navigate('/accounts');
  };

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="col-12 col-md-8 col-lg-6 text-center">
        {/* Emoji */}
        <div className="display-1 mb-4">😊</div>

        {/* Title and Message */}
        <h2 className="fw-bold mb-3">Feedback Submitted</h2>
        <p className="mb-1">Thank you for submitting your feedback.</p>
        <p className="mb-4">
          Head towards the next teacher or exit the application if you are done with the evaluation of all the teachers. Thanks again!
        </p>

        {/* Buttons */}
        <div className="d-grid gap-3 col-12 mx-auto">
          <button className="btn btn-primary btn-lg" onClick={nextTeacher}>
            Next Teacher
          </button>
          <button className="btn btn-outline-secondary btn-lg" onClick={exitMain}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Submission;
