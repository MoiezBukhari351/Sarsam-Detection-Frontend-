// Dashboard.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Buttons from '../Buttons/buttons';

function Dashboard() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [arid, setAridNo] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');
  const colors = ['#007bff', '#28a745', '#dc3545', '#ffc107', '#17a2b8'];

  useEffect(() => {
    const fetchStudent = async () => {
      const token = localStorage.getItem('arid_no');
      if (!token) {
        alert('Please login first');
        navigate('/StudentLogin');
        return;
      }

      try {
        const response = await axios.get(`http://127.0.0.1:5000/student/details/${token}`);
        setStudent(response.data);
        setAridNo(token);
        setError('');

        const res = await axios.get(`http://localhost:5000/enrollment/Enrollment/${token}`);
        setCourses(res.data);
        if (!res.data || res.data.length === 0) {
          alert('No enrolled courses for: ' + token);
        }
      } catch (err) {
        console.error('Error fetching student or courses:', err);
        setError(err.message);
        setStudent(null);
      }
    };

    fetchStudent();
  }, [navigate]);

  const handleCourseClick = (courseCode) => {
    console.log('courseCode:', courseCode);

    const teacherName = typeof courseCode.teacher === 'object' ? courseCode.teacher.name : courseCode.teacher;
    const teacherNo = typeof courseCode.teacher === 'object' ? courseCode.teacher.id || courseCode.teacher.name : courseCode.teacher;
    const courseNo = courseCode.course?.course_no || courseCode.title || 'Unknown';

    console.log("Session to be saved:", student?.session);
    console.log("Section to be saved:", student?.section);

    if (!student?.session || !student?.section) {
      alert("Session or section information is missing.");
      return;
    }

    localStorage.setItem('teacher_name', teacherName);
    localStorage.setItem('teacher_no', teacherNo);
    localStorage.setItem('teacher_subject', courseNo);
    localStorage.setItem('session', student.session);
    localStorage.setItem('section', student.section);

    navigate('/studentEvaluation');
  };

  if (!student) {
    return <div>There are no student details in the database</div>;
  }

  return (
    <div className="container d-flex justify-content-center">
      <div className="col-12 col-md-10 col-lg-8">
        <div className="text-center bg-primary text-white rounded p-4 mb-4">
          <h2 className="fw-bold">Welcome, {student.name}!</h2>
          <p className="mb-1">Ready to evaluate your teachers?</p>
          <em className="text-light">"Honesty is the first chapter in the book of wisdom"</em>
        </div>

        <div className="bg-danger text-white rounded p-3 mb-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-0">{arid}</h6>
              <h4 className="mb-0">{student.section}</h4>
            </div>
            <div className="bg-primary text-white px-3 py-1 rounded fw-bold">
              {student.session}
            </div>
          </div>
        </div>

        <div className="mb-3">
          <h5 className="fw-semibold">Enrolled Courses</h5>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            {courses.map((courseItem, index) => (
              <div key={index} className="flex-fill text-center" style={{ minWidth: '120px' }}>
                <Buttons
                  name={courseItem.title}
                  style={{ backgroundColor: colors[index % colors.length], color: 'white' }}
                  onClick={() => handleCourseClick(courseItem)}
                />
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-muted mt-3">Click on the course to start evaluation!</p>
      </div>
    </div>
  );
}

export default Dashboard;