import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import type { AuthState } from '@/types';

type NavbarProps = {
  authState: AuthState;
  onLogout: () => void;
};

export default function Navbar({ authState, onLogout }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate('/');
    setMenuOpen(false);
  }

  return (
    <nav className="bg-white shadow-sm border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-blue-700 tracking-tight">Voice of Hope</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
            <Link to="/#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About</Link>
            <Link to="/#donate" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Donate</Link>
            {authState.isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-1.5 text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-blue-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-blue-100 px-4 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-slate-700 font-medium py-2">Home</Link>
          <Link to="/#donate" onClick={() => setMenuOpen(false)} className="text-slate-700 font-medium py-2">Donate</Link>
          {authState.isLoggedIn ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-slate-700 font-medium py-2">Dashboard</Link>
              <button onClick={handleLogout} className="text-left text-red-600 font-medium py-2">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-blue-600 font-medium py-2">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-blue-600 text-white text-center py-2 rounded-lg font-medium">Register as Volunteer</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
