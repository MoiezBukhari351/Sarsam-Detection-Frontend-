import React from 'react';
import { useNavigate } from 'react-router-dom';

function Accounts() {
    const navigate = useNavigate();

     const handleAdmin = () => {
      navigate('/AdminLogin');
    }

    const handleStudent = () => {
      navigate('/studentLogin');
    }
    const  GoBack=() =>{
        navigate('/')
    }

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card p-4 d-flex flex-column align-items-center text-center w-100" style={{ maxWidth: '400px' }}>
                
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" className="img-fluid mb-3" alt="React logo" style={{ width: '150px', height: '150px' }} />

                
                <h3>Understanding What's Meant,</h3>
                <h3>Not Just What's Said</h3>

                <div className="d-flex flex-column gap-2 mt-3 w-100">
                    <button className="btn btn-primary w-100"onClick={handleAdmin}>Admin Login</button>
                    <button className="btn btn-primary w-100" onClick={handleStudent}>Student Login</button>
                </div>
                <div className="footer mt-4 w-100">
                    <button className="btn btn-primary w-70" onClick={GoBack}>Back</button>
                </div>

            </div>
        </div>
    );
}

export default Accounts;
