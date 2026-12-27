import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, KeyRound, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      
      {/* Soft Organic Background Accents */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#A47551]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#5E705D]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        
        {/* Back Link */}
        <div className="mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#675E55] hover:text-[#2D2724] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Public Website
          </Link>
        </div>

        {/* Card */}
        <div className="bg-[#FFFDF9] border border-[#DFD6C7] rounded-3xl p-8 shadow-xl shadow-[#3D352E]/8 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#DFD6C7] via-[#A47551] to-[#DFD6C7]" />
          
          <div className="text-center space-y-3 pt-1">
            <img 
              src="/logo.png" 
              alt="Wrap Expert" 
              className="h-14 w-auto object-contain mx-auto" 
            />
            <h1 className="font-editorial text-3xl font-bold text-[#2B2522]">Management Console</h1>
            <p className="text-xs text-[#7D7369] uppercase tracking-widest font-semibold">
              VS Expert Manufacturers • Wrap Expert®
            </p>
          </div>

          {error && (
            <div className="p-3 bg-[#F9ECEA] border border-[#E5C5BF] text-[#8E3E33] text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#5C534B] mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9A8F83] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-sm focus:outline-none focus:ring-2 focus:ring-[#A47551] focus:bg-[#FFFDF9] placeholder:text-[#A89E92]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C534B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#9A8F83] absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FBF8F3] border border-[#DFD6C7] rounded-xl text-[#2D2724] text-sm focus:outline-none focus:ring-2 focus:ring-[#A47551] focus:bg-[#FFFDF9] placeholder:text-[#A89E92]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#3D352E] hover:bg-[#2B2522] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-[#CFA788]" />
                <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
              </button>
            </div>
          </form>

        </div>

        <p className="text-center text-[11px] text-[#9A8F83] mt-6">
          Private Administrative Console • Authorized Personnel Only
        </p>

      </div>
    </div>
  );
}
