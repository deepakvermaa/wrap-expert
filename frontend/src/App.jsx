import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import api from './services/api';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function AppLayout({ children, settings }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.pathname.startsWith('/admin');

  // Keyboard shortcut Ctrl+Shift+A opens Admin Login without cluttering public UI
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin/login');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div className="site-shell min-h-screen flex flex-col public-shell bg-[#FBF8F3] text-[#2D2724] overflow-x-hidden">
      {!isAdmin && <Navbar settings={settings} />}
      <main className="flex-1">
        {children}
      </main>
      {!isAdmin && <Footer settings={settings} />}
    </div>
  );
}

export default function App() {
  const [settings, setSettings] = useState({
    businessName: 'VS Expert Manufacturers',
    brandName: 'Wrap Expert',
    registeredAddress: 'Gwalior-474006 (M.P.), India',
    email: 'vsexpertmanufacturers@gmail.com',
    phoneNumber: '+91 99773 30952',
    whatsappNumber: '919977330952',
    gstNumber: '23AABCV1234M1Z2',
    workingHours: 'Monday - Saturday: 9:00 AM - 7:00 PM (IST)',
    ownerName: 'Vijay Shankar Verma',
    ownerPhotoUrl: '/owner-portrait.jpg'
  });

  const loadSettings = () => {
    api.get('/settings')
      .then((res) => {
        if (res.data) setSettings(res.data);
      })
      .catch((err) => console.log('Using default company settings'));
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <AppLayout settings={settings}>
          <Routes>
            {/* Public B2B Website Routes */}
            <Route path="/" element={<Home settings={settings} />} />
            <Route path="/products" element={<Products settings={settings} />} />
            <Route path="/products/:slug" element={<ProductDetail settings={settings} />} />
            <Route path="/about" element={<About settings={settings} />} />
            <Route path="/contact" element={<Contact settings={settings} />} />

            {/* Private Admin Management Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard onSettingsUpdated={setSettings} />} />
          </Routes>
        </AppLayout>
      </Router>
    </AuthProvider>
  );
}
