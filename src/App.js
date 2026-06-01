import React from 'react';
import './App.css';

function App() {
  const apiUrl = process.env.REACT_APP_API_URL || 'https://smart-interview-backend-h04s.onrender.com';
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Interview Preparation System</h1>
        <p>Backend API: {apiUrl}</p>
        <button onClick={() => window.location.href = `${apiUrl}/api/health`}>
          Test Backend Health
        </button>
      </header>
    </div>
  );
}

export default App;