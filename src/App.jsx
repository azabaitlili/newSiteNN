import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './components/Admin/Dashboard';
import './App.css'; 

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem('admin_token');
    if (token) setIsAuthenticated(true);
  }, []);

  return (
    <div className="App">
      {isAuthenticated ? (
        <Dashboard onLogout={() => {
          sessionStorage.removeItem('admin_token');
          setIsAuthenticated(false);
        }} />
      ) : (
        <LoginPage onLogin={() => {
          sessionStorage.setItem('admin_token', 'demo-token');
          setIsAuthenticated(true);
        }} />
      )}
    </div>
  );
}

export default App;