import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (register(name, email, password)) {
      navigate('/account');
    } else {
      setError('User with this email already exists');
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center bg-[#F5F4F2]">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-serif text-center mb-8">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#1A1A1A] transition-colors"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-[#1A1A1A] transition-colors"
              placeholder="name@example.com"
              required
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
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors"
          >
            Create Account
          </button>
        </form>
        <div className="mt-8 text-center">
          <Link to="/login" className="text-sm text-stone-500 hover:text-[#1A1A1A] underline underline-offset-4">
            Already have an account? Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};
