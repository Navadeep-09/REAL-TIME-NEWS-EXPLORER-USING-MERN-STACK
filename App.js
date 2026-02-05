import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import NewsList from './components/NewsList';
import './App.css';

function App() {
  const isLoggedIn = !!localStorage.getItem('userEmail');

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    alert("Logged out successfully!");
    window.location.href = "/";
  };

  return (
    <Router>
      <div className="App">
        {/* --- NAVIGATION BAR --- */}
        <nav style={{ 
          padding: '20px 40px', 
          background: 'rgba(0,0,0,0.9)', 
          display: 'flex', 
          justifyContent: 'center', // Centers the Welcome Title
          alignItems: 'center',
          borderBottom: '2px solid #444',
          position: 'relative' // Allows us to pin the logout button to the right
        }}>
          
          {/* Your exact sentence - Stays centered always */}
          <h1 style={{ 
            color: 'white', 
            margin: 0, 
            fontSize: '24px', 
            letterSpacing: '2px', 
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            WELCOME TO REAL-TIME NEWS EXPLORER
          </h1>

          {/* Logout button placed only at the right corner when logged in */}
          {isLoggedIn && (
            <button 
              onClick={handleLogout} 
              style={{ 
                position: 'absolute', 
                right: '40px', 
                background: '#ff4d4d', 
                border: 'none', 
                color: 'white', 
                fontWeight: 'bold', 
                fontSize: '14px', 
                cursor: 'pointer',
                padding: '8px 15px',
                borderRadius: '5px'
              }}
            >
              LOGOUT
            </button>
          )}
        </nav>

        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={isLoggedIn ? <NewsList /> : <Navigate to="/register" />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;