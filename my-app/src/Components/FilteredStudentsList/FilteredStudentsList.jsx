import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const FilteredStudentScreen = () => {
  const { state } = useLocation();
  const { teacherId, course, section, studentCount } = state || {};

  const [students, setStudents] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Get student ARIDs
        const studentRes = await axios.get('http://127.0.0.1:5000/evaluation/students', {
          params: {
            teacher_id: teacherId,
            section: section,
          },
        });
        setStudents(studentRes.data.students);
        // 2. Get evaluation data (one-time)
        const evalRes = await axios.get('http://127.0.0.1:5000/evaluation/all', {
          params: {
            teacher_no: teacherId,
            course_no: course,
            section: section,
          },
        });
        setEvaluations(evalRes.data.evaluations);
      } catch (err) {
        console.error("❌ Error fetching data:", err);
      }
    };

    if (teacherId && section && course) {
      fetchData();
    }
  }, [teacherId, section, course]);

  const handleStudentClick = (arid_no) => {
    const studentEvaluation = evaluations.find(e => e.arid_no === arid_no);

    if (!studentEvaluation) {
      alert(`⚠️ Evaluation not found for ${arid_no}`);
      return;
    }

    // Navigate to Graph Screen with student evaluation
    navigate('/EvaluationGraphs', {
      state: {
        arid_no,
        teacher_no: teacherId,
        course_no: course,
        section,
        ...studentEvaluation,
      },
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary fw-bold">📊 Filtered Evaluation Details</h2>

      {/* Info Header */}
      <div className="d-flex gap-3 flex-wrap mb-4">
        <span className="btn btn-outline-primary">👨‍🏫 Teacher ID: {teacherId}</span>
        <span className="btn btn-outline-success">📘 Course: {course}</span>
        <span className="btn btn-outline-warning">🏫 Section: {section}</span>
        <span className="btn btn-outline-info">👥 Students: {studentCount}</span>
      </div>

      {/* Student List */}
      <h4 className="fw-bold text-primary">👨‍🎓 Student List</h4>
      <div className="row mt-3">
        {students.length > 0 ? (
          students.map((arid, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div
                className="card shadow-sm border-primary"
                style={{ cursor: 'pointer' }}
                onClick={() => handleStudentClick(arid)}
              >
                <div className="card-body text-center">
                  <h6 className="card-title text-primary">{arid}</h6>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No students found.</p>
        )}
      </div>
    </div>
  );
};

export default FilteredStudentScreen;
