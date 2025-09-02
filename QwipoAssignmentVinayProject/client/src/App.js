import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import CustomerListPage from './pages/CustomerListPage';
import CustomerDetailPage from './pages/CustomerDetailPage';
import CustomerFormPage from './pages/CustomerFormPage';
import './App.css';

// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// Create a wrapper component to handle the message logic
function AppContent() {
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const location = useLocation();

  // Show message from navigation state (e.g., after delete operations)
  useEffect(() => {
    if (location.state && location.state.message) {
      setMessage(location.state.message);
      setMessageType('success');
      
      // Clear the state to prevent showing the message again on refresh
      window.history.replaceState({}, document.title);
      
      // Auto-hide message after 3 seconds
      const timer = setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1>Customer Management System</h1>
          <p>Manage your customers and their addresses efficiently</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {message && (
            <div className={`alert alert-${messageType} alert-dismissible fade show`} role="alert">
              {message}
              <button 
                type="button" 
                className="btn-close" 
                onClick={() => {
                  setMessage('');
                  setMessageType('');
                }}
                aria-label="Close"
              ></button>
            </div>
          )}
          
          <Routes>
            <Route path="/" element={<Navigate to="/customers" replace />} />
            <Route path="/customers" element={<CustomerListPage />} />
            <Route path="/customers/new" element={<CustomerFormPage />} />
            <Route path="/customers/edit/:id" element={<CustomerFormPage />} />
            <Route path="/customers/:id" element={<CustomerDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Customer Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// 404 Not Found component
const NotFound = () => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="text-center">
        <h2>404 - Page Not Found</h2>
        <p>The page you are looking for doesn't exist.</p>
        <a href="/customers" className="btn btn-primary">Go to Customers</a>
      </div>
    </div>
  );
};

// Main App component with Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;