import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
  const navigate = useNavigate();

  const [action, setAction] = useState("Login");

  // Form fields
  const [name, setName] = useState('');
  const [arid_no, setAridNo] = useState('');
  const [session, setSession] = useState('');
  const [department, setDepartment] = useState('');
  const [section, setSection] = useState('');
  const [password, setPassword] = useState('');

  // === LOGIN FUNCTION ===
  const handleStudentLogin = async () => {
    try {
      const response = await axios.post('http://127.0.0.1:5000/student/login', {
        arid_no,
        password,
      });

      // Save each value in localStorage
      localStorage.setItem('StudentToken', response.data.token);
      localStorage.setItem('student_arid_no', response.data.arid_no);
      localStorage.setItem('student_name', response.data.name);
      localStorage.setItem('student_session', response.data.session);
      localStorage.setItem('student_department', response.data.department);
      localStorage.setItem('student_section', response.data.section);

      alert("Login Successful!");
      navigate('/StudentDashboard');
    } catch (error) {
      alert("Login failed: " + (error.response?.data?.message || error.message));
    }
  };

  // === SIGNUP FUNCTION ===
  const handleStudentSignup = async () => {
    if (!arid_no || !name || !session || !department || !section || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await axios.post('http://127.0.0.1:5000/student/signup', {
        arid_no,
        name,
        session,
        department,
        section,
        password,
      });

      alert("Signup Successful!");
      setAction("Login"); // Switch to Login view
    } catch (error) {
      alert("Signup failed: " + (error.response?.data?.message || error.message));
      console.error("Signup error:", error);
    }
  };

  // === SUBMIT HANDLER ===
  const handleSubmit = (e) => {
    e.preventDefault();
    if (action === "Login") {
      handleStudentLogin();
    } else {
      handleStudentSignup();
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <div className="text-center mb-4">
            <h3 className="fw-bold">{action === "Login" ? "Student Login" : "Student Signup"}</h3>
            <p>{action === "Login" ? "Log in to your student portal" : "Register as a new student"}</p>
          </div>

          <div className="card p-4 shadow-sm">
            <form onSubmit={handleSubmit}>
              {action === "Sign Up" && (
                <>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Session (e.g. 2021-2025)"
                      value={session}
                      onChange={(e) => setSession(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Department (e.g. CS)"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Section (e.g. A)"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      required
                    />
                  </div>
                </>
              )}

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="ARID No"
                  value={arid_no}
                  onChange={(e) => setAridNo(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-primary w-100">
                  {action}
                </button>
              </div>
            </form>

            <div className="text-center mt-3">
              {action === "Login" ? (
                <p>
                  Don't have an account?{" "}
                  <button className="btn btn-link p-0" onClick={() => setAction("Sign Up")}>
                    Sign Up
                  </button>
                </p>
              ) : (
                <p>
                  Already registered?{" "}
                  <button className="btn btn-link p-0" onClick={() => setAction("Login")}>
                    Login
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;
