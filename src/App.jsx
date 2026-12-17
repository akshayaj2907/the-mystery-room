import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { GameAuthProvider } from './hooks/useGameAuth';
import GamePage from './pages/GamePage';
import HomePage from './pages/HomePage';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfilePage';
import RoomsPage from './pages/RoomsPage';

function AppShell() {
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });

  const openAuth = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  return (
    <div className="flex min-h-screen flex-col bg-mystery-bg text-parchment">
      <Navbar onOpenAuth={openAuth} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenAuth={openAuth} />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/play/:roomId" element={<GamePage />} />
          <Route path="/daily" element={<GamePage isDaily />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GameAuthProvider>
        <AppShell />
      </GameAuthProvider>
    </BrowserRouter>
  );
}
