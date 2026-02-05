import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Added this to make the Link work

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Clears the fields when the user arrives at the login page
  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      // Saving both Name and Email correctly
      localStorage.setItem('userName', response.data.username);
      localStorage.setItem('userEmail', response.data.email);
      
      alert("Login Successful!");
      window.location.href = "/"; 
    } catch (error) {
      alert(error.response?.data?.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <form onSubmit={handleLogin} style={{ background: 'white', padding: '30px', borderRadius: '10px', width: '350px', border: '2px solid black' }}>
        <h2 style={{ color: 'black', textAlign: 'center', marginBottom: '20px' }}>Login</h2>
        
        <label style={{ fontWeight: 'bold' }}>Email Address</label>
        <input 
          type="email" 
          placeholder="Enter Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="one-time-code" 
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
          LOGIN
        </button>

        {/* MODIFIED: Added your specific sentence here */}
        <p style={{ textAlign: 'center', marginTop: '15px', color: 'black' }}>
          If don't registered then <Link to="/register" style={{ fontWeight: 'bold', color: 'blue', textDecoration: 'underline' }}>Register Here</Link>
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
  cursor: 'pointer',
  marginTop: '10px'
};

export default Login;