// src/App.jsx
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';

// Import all components
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import AdminPanel from './components/AdminPanel';

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setShowAdmin(false);
  };

  return (
    <div className="App">
      <Header 
        user={user} 
        onLoginClick={() => setShowLogin(true)} 
        onLogout={handleLogout}
        onAdminClick={() => setShowAdmin(true)}
      />
      
      <Hero />
      <Products />
      <About />
      <Services />
      <Contact />
      <Footer />

      <LoginModal 
        show={showLogin} 
        onHide={() => setShowLogin(false)} 
        onLogin={handleLogin}
      />

      {user && user.role === 'admin' && (
        <AdminPanel 
          show={showAdmin} 
          onHide={() => setShowAdmin(false)}
          user={user}
        />
      )}
    </div>
  );
}

export default App;