import React from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LogoStrip from './components/LogoStrip';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ClubsDirectory from './pages/ClubsDirectory';
import Leaderboard from './pages/Leaderboard';
import Results from './pages/Results';
import Announcements from './pages/Announcements';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Blogs from './pages/Blogs';
import EBadges from './pages/EBadges';
import Board from './pages/Board';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clubs" element={<ClubsDirectory />} />
          <Route path="/board" element={<Board />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/results" element={<Results />} />
          {/* The page's old address. */}
          <Route path="/sports" element={<Navigate to="/results" replace />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/e-badges" element={<EBadges />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <LogoStrip />
        <Footer />
      </div>
    </Router>
  );
}

export default App;