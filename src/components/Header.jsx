import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  BookOpen, 
  Users, 
  Zap, 
  FileText, 
  UserCircle,
  Home
} from 'lucide-react';

const Header = ({ currentUser }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/tutoring', icon: BookOpen, label: 'Tutoring' },
    { path: '/skills', icon: Zap, label: 'Skills' },
    { path: '/resources', icon: FileText, label: 'Resources' },
    { path: '/study-groups', icon: Users, label: 'Groups' },
    { path: '/profile', icon: UserCircle, label: 'Profile' },
  ];

  return (
    <header className="glass-effect border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PeerLink</h1>
              <p className="text-xs text-white/70">Connect • Learn • Earn</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1 bg-white/10 rounded-xl p-2">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  location.pathname === path
                    ? 'bg-white/20 text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </nav>

          {/* User Info & Wallet */}
          <div className="flex items-center space-x-4">
            {currentUser && (
              <div className="hidden sm:flex items-center space-x-3 text-white">
                <div className="text-right">
                  <p className="font-semibold text-sm">{currentUser.username}</p>
                  <p className="text-xs text-white/70">Rep: {currentUser.reputationScore}</p>
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <UserCircle className="w-5 h-5 text-white" />
                </div>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 flex space-x-1 bg-white/10 rounded-xl p-2 overflow-x-auto">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all whitespace-nowrap ${
                location.pathname === path
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;