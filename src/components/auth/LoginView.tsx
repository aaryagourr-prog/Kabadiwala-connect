import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Recycle, Leaf, ArrowRight, UserCheck, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../../types';

export const LoginView: React.FC = () => {
  const { allUsers, loginAs, registerUser } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  
  // Login state
  const [identifier, setIdentifier] = useState('9876543210');
  const [password, setPassword] = useState('••••••••');
  
  // Signup state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState<UserRole>('customer');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Match by phone or email, or default to first
    const cleanId = identifier.trim().toLowerCase();
    const matched = allUsers.find(u => 
      u.mobile.includes(cleanId) || u.email.toLowerCase() === cleanId
    );
    if (matched) {
      loginAs(matched.id);
    } else {
      loginAs('USR-CUST-01');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser({
      name: fullName || 'New Member',
      email: email || `${fullName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      mobile: mobile || '+91 99000 11223',
      address: address || 'Laxmangarh, Rajasthan',
      role,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-slate-50 to-emerald-50/30 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo */}
        <div className="inline-flex relative items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-xl shadow-emerald-600/25 mb-4">
          <Recycle className="w-8 h-8 text-white animate-[spin_16s_linear_infinite]" />
          <Leaf className="w-4 h-4 text-emerald-200 absolute -bottom-1 -right-1" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-['Outfit']">
          KabadiConnect
        </h1>
        <p className="mt-1 text-sm font-semibold text-emerald-700 tracking-wide">
          “Turn Waste Into Value.”
        </p>
        <p className="mt-2 text-xs text-slate-500 max-w-xs mx-auto">
          India's smart circular scrap pickup and recycling network for households & local collectors.
        </p>
      </div>

      {/* SIH Hackathon Fast Demo Access Bar */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="p-3 bg-white/80 backdrop-blur-md rounded-2xl border border-emerald-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              SIH Presentation 1-Click Demo Login
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => loginAs('USR-CUST-01')}
              className="px-3 py-2 text-left rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition flex items-center gap-2 group"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Priya"
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-emerald-400"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-emerald-950 truncate">Priya Sharma</p>
                <p className="text-[10px] text-emerald-700 font-medium">Customer Role</p>
              </div>
            </button>

            <button
              onClick={() => loginAs('USR-KAB-01')}
              className="px-3 py-2 text-left rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 transition flex items-center gap-2 group"
            >
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80"
                alt="Rajesh"
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-amber-400"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-amber-950 truncate">Rajesh Kumar</p>
                <p className="text-[10px] text-amber-700 font-medium">Kabadiwala Role</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-6 px-6 shadow-xl shadow-slate-200/60 rounded-3xl border border-slate-200/80 sm:px-8">
          {/* Mode Switch Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                mode === 'login' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                mode === 'signup' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mobile Number or Email
                </label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="+91 98765 43210 or email"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Password / OTP
                  </label>
                  <button
                    type="button"
                    onClick={() => alert('Demo password reset link sent to registered mobile!')}
                    className="text-xs text-emerald-700 hover:underline font-medium"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Login to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-xs text-slate-500">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  Create one now
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  I want to join as:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('customer')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      role === 'customer'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-500'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${role === 'customer' ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span>Customer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('kabadiwala')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      role === 'kabadiwala'
                        ? 'bg-amber-50 border-amber-500 text-amber-800 ring-1 ring-amber-500'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${role === 'kabadiwala' ? 'text-amber-600' : 'text-slate-400'}`} />
                    <span>Kabadiwala</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Address / Operational Area
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Jaipur Road, Laxmangarh, Rajasthan"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition"
              >
                <span>Create {role === 'customer' ? 'Customer' : 'Kabadiwala'} Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-xs text-slate-500">
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  Sign In
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
