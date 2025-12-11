import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import BookingPage from './pages/BookingPage';
import { AuthProvider } from './contexts/AuthContext';
import { ShowsProvider } from './contexts/ShowsContext';

export default function App() {
  return (
    <AuthProvider>
      <ShowsProvider>
        <BrowserRouter>
          <header style={{padding:12,borderBottom:'1px solid #eee'}}>
            <Link to="/">Home</Link> | <Link to="/admin">Admin</Link>
          </header>
          <main style={{padding:12}}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/booking/:id" element={<BookingPage />} />
            </Routes>
          </main>
        </BrowserRouter>
      </ShowsProvider>
    </AuthProvider>
  );
}