import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setUsername('');
    setEmail('');
    setPassword('');
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();

    // MODIFIED: Strict Gmail Validation logic
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      alert("Please use a valid Gmail address (must end with @gmail.com)");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', { username, email, password });
      alert("Registration Successful! Please login now.");
      navigate('/login'); 
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <form onSubmit={handleRegister} style={{ background: 'white', padding: '30px', borderRadius: '10px', width: '350px', border: '2px solid black' }}>
        <h2 style={{ color: 'black', textAlign: 'center', marginBottom: '20px' }}>Register</h2>
        
        <label style={{ fontWeight: 'bold' }}>User Name</label>
        <input 
          type="text" 
          placeholder="Enter Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="off"
          style={inputStyle}
          required 
        />

        <label style={{ fontWeight: 'bold' }}>Email Address</label>
        <input 
          type="email" 
          placeholder="example@gmail.com" // Updated placeholder
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
          style={inputStyle}
          required 
        />
        
        <label style={{ fontWeight: 'bold' }}>Password</label>
        <input 
          type="password" 
          placeholder="Enter Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          style={inputStyle}
          required 
        />
        
        <p style={{ fontSize: '12px', color: 'black', marginTop: '-5px', marginBottom: '15px' }}>
          Create New Password not Email Password.
        </p>
        
        <button type="submit" style={buttonStyle}>
          REGISTER
        </button>

        <p style={{ textAlign: 'center', marginTop: '15px', color: 'black' }}>
          If already registered then <Link to="/login" style={{ fontWeight: 'bold', color: 'blue', textDecoration: 'underline' }}>Login Here</Link>
        </p>
      </form>
    </div>
  );
}

const inputStyle = {
  width: '100%', 
  padding: '10px', 
  margin: '10px 0', 
  border: '1px solid black', 
  boxSizing: 'border-box'
};

const buttonStyle = {
  width: '100%', 
  padding: '12px', 
  backgroundColor: 'black', 
  color: 'white', 
  fontWeight: 'bold', 
  border: 'none', 
  cursor: 'pointer'
};

export default Register;