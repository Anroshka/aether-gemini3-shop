import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck } from 'lucide-react';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(email, password)) {
      // Check if admin - we need to access the user from context, but login is synchronous here
      // However, login updates the state which might be async in React batching, 
      // but the login function in AuthContext returns true/false based on immediate check.
      // We need to verify if the logged in user is actually an admin.
      // Since we can't easily get the user object back from login() without changing the interface,
      // we can rely on the fact that the only admin is the hardcoded one for now, 
      // or we can check the email again here, OR we can trust that if login returned true, 
      // we can check the user state in a useEffect.
      
      // But for a smoother UX, let's just check the credentials logic here or assume 
      // if it's the admin email.
      
      if (email === 'admin@aether.com' || email === 'admin') {
         navigate('/admin');
      } else {
        // If a regular user tries to log in here
        logout(); // Log them out immediately
        setError('Access denied. Admin privileges required.');
      }
    } else {
      setError('Invalid admin credentials');
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center bg-[#F5F4F2]">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <ShieldCheck size={48} className="mb-4 text-[#1A1A1A]" />
          <h1 className="text-4xl font-serif text-center">Admin Portal</h1>
          <p className="text-stone-500 text-sm mt-2 uppercase tracking-widest">Restricted Access</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="text-red-500 text-sm text-center">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Username</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#1A1A1A] transition-colors"
              placeholder="admin"
            />
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#1A1A1A] transition-colors"
              placeholder="••••••••"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
