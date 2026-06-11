import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DevModeProvider } from './store/DevModeContext';
import Navbar from './components/Navbar';
import DevModeBar from './components/DevModeBar';
import LibraryPage from './pages/LibraryPage';
import ReviewPage from './pages/ReviewPage';
import { useState, useEffect } from 'react';
import { wordApi } from './services/api';

// Thin wrapper to share dueCount across Navbar without heavy global state
const AppInner = () => {
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const { count } = await wordApi.getDue();
        setDueCount(count);
      } catch { /* silently fail */ }
    };
    load();
    const interval = setInterval(load, 60_000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-shell">
      <Navbar dueCount={dueCount} />
      <Routes>
        <Route path="/" element={<LibraryPage />} />
        <Route path="/review" element={<ReviewPage />} />
      </Routes>
      <DevModeBar />
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <DevModeProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#181c27',
            color: '#eef0f6',
            border: '1px solid #2a2f3e',
            borderRadius: '10px',
            fontSize: '0.875rem',
          },
          success: { iconTheme: { primary: '#4ade80', secondary: '#181c27' } },
          error:   { iconTheme: { primary: '#f87171', secondary: '#181c27' } },
        }}
      />
      <AppInner />
    </DevModeProvider>
  </BrowserRouter>
);

export default App;
