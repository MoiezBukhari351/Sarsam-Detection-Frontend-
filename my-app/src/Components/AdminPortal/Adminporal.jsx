import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminPort() {
  const navi = useNavigate();

  const [Action, setAction] = useState("Login");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Name, setName] = useState("");

  const Adminlogin = async () => {
  try {
    const responselog = await axios.post("http://127.0.0.1:5000/admin/login", {
      email: Email,
      password: Password,
    });

    alert("Admin Login successfully");

    // Save token and name correctly from response
    localStorage.setItem("AdminToken", responselog.data.token);
    localStorage.setItem("AdminName", responselog.data.name); // name must be returned from backend

    navi('/AdminResults');
  } catch (error) {
    alert("Admin not present. Please sign up as admin.");
    console.error("Login Error:", error);
  }
};


  const AdminSign = async () => {
    if (!Name || !Email || !Password) {
      alert("Please fill in all fields");
      return;
    }
    try {
      const responselog = await axios.post("http://127.0.0.1:5000/admin/signup", {
        email: Email,
        password: Password,
        name: Name,
      });

      localStorage.setItem("AdminToken", responselog.data.token);
      alert("Signup Successful!");
      console.log("Signup Success", responselog.data);
      navi('/AdminResults');
    } catch (error) {
      alert("Error while signing up: " + (error.response?.data || error.message));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Action === "Login") {
      Adminlogin();
    } else {
      AdminSign();
    }
  };

  return (
    <div>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6">
            <div className="text-center mb-4">
              <h3 className="fw-bold">{Action}</h3>
              <div
                className="mx-auto"
                style={{
                  width: "60px",
                  height: "4px",
                  background: "#1F1FF1",
                  borderRadius: "2px",
                }}
              ></div>
            </div>

            <div className="card p-4 shadow-sm">
              <form onSubmit={handleSubmit}>
                {Action === "Login" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Admin email</label>
                      <input
                          type="text"
                          className="form-control"
                          placeholder="admin email"
                          value={Email} // ✅ Correct
                          onChange={(e) => setEmail(e.target.value)} // ✅ Correct
/>

                    </div>

                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </>
                )}

                {Action === "Sign Up" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Admin Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="admin name"
                        value={Name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </>
                )}

                <div className="text-center">
                  <button type="submit" className="btn btn-primary">
                    {Action}
                  </button>
                </div>
              </form>

              <div className="text-center mt-3">
                {Action === "Login" ? (
                  <p>
                    Don't have an account?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0"
                      onClick={() => setAction("Sign Up")}
                    >
                      Sign up
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0"
                      onClick={() => setAction("Login")}
                    >
                      Login
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPort;
