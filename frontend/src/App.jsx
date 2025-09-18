import React, { useEffect, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box, useMediaQuery } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './layout/Header';
import HeroSection from './landing/HeroSection';
import Footer from './layout/Footer';
import WhyChoose from './landing/WhyChoose';
import ProductShowcase from './landing/ProductShowcase';
import TestimonialsSection from './landing/TestimonialsSection';
import ProcessSection from './landing/ProcessSection';
import PartnersSection from './landing/PartnersSection';
import FAQSection from './landing/FAQSection';
import LoginModal from './shared/LoginModal';
import DashboardPage from './pages/DashboardPage';
import DocumentsPage from './pages/DocumentsPage';
import ClientDocumentsPage from './pages/ClientDocumentsPage';
import InvoiceSearchPage from './pages/InvoiceSearchPage';
import POSearchPage from './pages/POSearchPage';
import DraftBLSearchPage from './pages/DraftBLSearchPage';
import { saveAuthSession, loadAuthSession, clearAuthSession } from './utils/authStorage';

const woodTheme = createTheme({
  palette: {
    primary: { main: '#8d6748' },
    secondary: { main: '#bfa074' },
    background: { default: '#ffffff', paper: '#fff8ee' },
    text: { primary: '#4e342e', secondary: '#8d6748' },
  },
  typography: {
    fontFamily: 'Merriweather, serif',
    h1: { fontWeight: 900, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 2 },
    h2: { fontWeight: 800, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
    h3: { fontWeight: 800, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
    h4: { fontWeight: 800, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
    h5: { fontWeight: 700, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
    h6: { fontWeight: 700, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
    button: { fontWeight: 700, fontFamily: 'Montserrat, Merriweather, serif', letterSpacing: 1 },
  },
  shape: { borderRadius: 8 },
  shadows: [
    'none',
    '0 2px 8px rgba(141,103,72,0.08)',
    '0 4px 16px rgba(141,103,72,0.10)',
    '0 8px 32px rgba(141,103,72,0.12)',
    ...Array(21).fill('0 8px 32px rgba(141,103,72,0.10)')
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.25s cubic-bezier(.4,2,.3,1)',
          boxShadow: '0 2px 8px rgba(141,103,72,0.08)',
          paddingLeft: 28,
          paddingRight: 28,
          fontWeight: 700,
          fontFamily: 'Montserrat, Merriweather, serif',
          letterSpacing: 1,
          background: 'linear-gradient(90deg, #bfa074 0%, #8d6748 100%)',
          color: '#fff8ee',
          '&:hover': {
            background: 'linear-gradient(90deg, #8d6748 0%, #bfa074 100%)',
            boxShadow: '0 8px 32px rgba(141,103,72,0.18)',
            transform: 'translateY(-2px)',
            color: '#fff8ee',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(255,248,238,0.96)',
          boxShadow: '0 8px 32px 0 rgba(141,103,72,0.10)',
          backdropFilter: 'blur(4px)',
          transition: 'background 0.5s, box-shadow 0.3s',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255,248,238,0.98)',
          boxShadow: '0 8px 32px 0 rgba(141,103,72,0.10)',
          backdropFilter: 'blur(2px)',
          transition: 'background 0.5s, box-shadow 0.3s',
        },
      },
    },
  },
});

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector('header');
  const headerHeight = header ? header.offsetHeight : 0;
  const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
  window.scrollTo({ top: y, behavior: 'smooth' });
};

function AppRoutes() {
  React.useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  const isMobile = useMediaQuery('(max-width:600px)');
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(() => loadAuthSession());
  const navigate = useNavigate();

  const handleLogin = (userData) => {
    setUser(userData);
    saveAuthSession(userData, 7);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
    navigate('/');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Routes>
        <Route path="/dashboard" element={user ? <DashboardPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/dashboard/documents" element={user ? <DocumentsPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/dashboard/client-documents" element={user ? <ClientDocumentsPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/dashboard/invoice" element={user ? <InvoiceSearchPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/dashboard/po" element={user ? <POSearchPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/dashboard/draftbl" element={user ? <DraftBLSearchPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/" element={
          <>
            <Header scrollToSection={scrollToSection} onLoginClick={() => setLoginOpen(true)} />
            <HeroSection scrollToSection={scrollToSection} isMobile={isMobile} />
            <WhyChoose isMobile={isMobile} />
            <ProductShowcase />
            <ProcessSection />
            <PartnersSection />
            <TestimonialsSection />
            <FAQSection />
            <Footer />
            <LoginModal
              open={loginOpen}
              onClose={() => setLoginOpen(false)}
              onLogin={handleLogin}
            />
          </>
        } />
      </Routes>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={woodTheme}>
      <CssBaseline />
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  );
}

export default App;
