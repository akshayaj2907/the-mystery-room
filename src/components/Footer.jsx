import React from 'react';
import { Link } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { useGameAuth } from '../hooks/useGameAuth';

export default function Footer() {
  const { isSupabaseConfigured, isAuthenticated } = useGameAuth();

  return (
    <footer className="mt-20 border-t border-antique-gold/15 bg-mystery-navy/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-antique-gold" />
            <span className="font-display text-sm font-bold tracking-[0.16em] text-antique-gold">THE MYSTERY ROOM</span>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-parchment-muted">
            Every room hides a secret. Explore five hand-illustrated chambers, uncover concealed relics, and piece
            together the Blackwood Estate case file.
          </p>
          <p className="text-[11px] text-parchment-muted/80">
            Storage Mode:{' '}
            <span className="font-medium text-antique-gold-light">
              {isSupabaseConfigured
                ? isAuthenticated
                  ? 'Supabase Cloud Sync Active'
                  : 'Supabase Ready (Playing as Guest)'
                : 'Local Guest Mode (localStorage)'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-parchment-muted">
          <Link to="/" className="hover:text-antique-gold transition">
            Home
          </Link>
          <Link to="/rooms" className="hover:text-antique-gold transition">
            Case Rooms
          </Link>
          <Link to="/daily" className="hover:text-antique-gold transition">
            Daily Challenge
          </Link>
          <Link to="/leaderboard" className="hover:text-antique-gold transition">
            Leaderboard
          </Link>
          <Link to="/profile" className="hover:text-antique-gold transition">
            Detective Dossier
          </Link>
        </div>
      </div>
    </footer>
  );
}
