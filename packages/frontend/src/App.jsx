import React, { useEffect, useState } from 'react';

function App() {
  const [dbStatus, setDbStatus] = useState('checking...');

  useEffect(() => {
    fetch('/api/status')
      .then(res => res.json())
      .then(data => setDbStatus(data.database === 'connected' ? 'Connected 🟢' : 'Error 🔴'))
      .catch(err => setDbStatus('Backend Offline 🔴'));
  }, []);

  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center">
      <div className="card shadow-lg p-5 beautiful-card text-center">
        <h1 className="display-4 fw-bold mb-4 gradient-text">MyTextAI</h1>
        <p className="lead mb-4">React Frontend & Node Express Backend Setup</p>
        
        <div className="d-flex flex-column gap-3">
          <div className="status-badge p-3 rounded-3 bg-dark-subtle border border-secondary">
            <h5 className="mb-0">Database Status: <span className="fw-bold">{dbStatus}</span></h5>
          </div>
          <button className="btn btn-primary btn-lg interactive-btn mt-3">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
