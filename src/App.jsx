import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { ThemeLibrary } from './pages/ThemeLibrary';
import { CustomizeFooter } from './pages/CustomizeFooter';
import { MyDesigns } from './pages/MyDesigns';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/themes" element={<ThemeLibrary />} />
            <Route path="/customize" element={<CustomizeFooter />} />
            <Route path="/designs" element={<MyDesigns />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
