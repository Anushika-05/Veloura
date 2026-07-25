import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Check, ShieldAlert, ArrowRight, ArrowLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function AuthPage() {
  const { login, signup, showToast } = useShop();
  const navigate = useNavigate();

  // Mode: 'login' | 'signup' | 'forgot' | 'otp' | 'verification'
  const [authMode, setAuthMode] = useState('login');
  
  // Input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '']);

  // OTP timer
  const [otpTimer, setOtpTimer] = useState(60);

  useEffect(() => {
    let interval = null;
    if (authMode === 'otp' && otpTimer > 0) {
      interval = setInterval(() => setOtpTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [authMode, otpTimer]);

  // Password Strength Meter calculation
  const getPasswordStrength = () => {
    if (!password) return { label: '', color: 'bg-zinc-200', pct: 0 };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    switch (score) {
      case 1:
        return { label: 'Weak', color: 'bg-rose-500', pct: 25 };
      case 2:
        return { label: 'Medium', color: 'bg-amber-500', pct: 50 };
      case 3:
        return { label: 'Strong', color: 'bg-emerald-400', pct: 75 };
      case 4:
        return { label: 'Exceptional', color: 'bg-emerald-600', pct: 100 };
      default:
        return { label: 'Weak', color: 'bg-rose-500', pct: 10 };
    }
  };

  const strength = getPasswordStrength();

  // Validations
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (num) => /^\d{10}$/.test(num);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    if (!password) {
      showToast('Password is required', 'error');
      return;
    }

    const success = login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Full name is required', 'error');
      return;
    }
    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    if (password.length < 8) {
      showToast('Password must be at least 8 characters long', 'error');
      return;
    }
    if (!validatePhone(phone)) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    // Trigger OTP Flow first to verify user authentic path!
    setAuthMode('otp');
    setOtpTimer(60);
    showToast('Verification OTP sent to your email & mobile!', 'info');
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setAuthMode('verification');
    showToast('Reset passcode instructions dispatched to email!', 'success');
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    const joined = otpCode.join('');
    if (joined.length < 4) {
      showToast('Please enter full 4-digit OTP code', 'error');
      return;
    }
    // Perform signup finalization
    const success = signup(name, email, password, phone);
    if (success) {
      navigate('/dashboard');
    }
  };

  const handleOtpChange = (idx, val) => {
    if (isNaN(val)) return;
    const nextOtp = [...otpCode];
    nextOtp[idx] = val.slice(-1);
    setOtpCode(nextOtp);

    // Auto focus next input
    if (val && idx < 3) {
      const nextInput = document.getElementById(`otp-input-${idx + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div id="auth-split-pane" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Left Column: Visual Brand Banner (ZARA / Nike luxury style) */}
      <div className="hidden md:block md:col-span-6 h-[550px] relative rounded-3xl overflow-hidden bg-zinc-900 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-black/10 z-10" />
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80"
          alt="Luxury apparel design"
          className="w-full h-full object-cover transition duration-1000 hover:scale-103"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-10 inset-x-8 z-20 text-white space-y-3">
          <span className="text-[10px] font-bold tracking-widest uppercase border border-white/20 bg-white/10 backdrop-blur px-2.5 py-1 rounded">LUXE PORTAL</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">Experience Masterpiece Engineering.</h2>
          <p className="text-xs text-zinc-300">Unlock priority reservations, express dispatch, double reward multipliers, and tailored sizing guidelines instantly.</p>
        </div>
      </div>

      {/* Right Column: Interactive Form Card */}
      <div className="md:col-span-6 glass-panel sleek-shadow-md p-6 sm:p-10 rounded-3xl max-w-md mx-auto w-full">
        
        {/* LOGIN MODE */}
        {authMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Access Your Portal</h2>
              <p className="text-xs text-zinc-400">Unlock your bespoke e-commerce tracking panels</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <input
                    id="login-email-input"
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Password</label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-xs text-zinc-450 hover:underline hover:text-zinc-700"
                  >
                    Forgot passcode?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password-input"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Remember me checkbox */}
              <label className="flex items-center gap-2 text-xs text-zinc-500 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="w-4 h-4 rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-950 focus:ring-0"
                />
                <span>Remember me on this secure workstation</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition text-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>Verify and Sign In</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Social Logins */}
            <div className="pt-4 border-t border-zinc-150 dark:border-zinc-800 text-center space-y-3">
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Or connect via secure networks</span>
              <div className="flex justify-center gap-3">
                <button type="button" onClick={() => showToast('Connecting to Apple servers...', 'info')} className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900 font-bold flex items-center gap-1.5 transition">
                   Apple ID
                </button>
                <button type="button" onClick={() => showToast('Connecting to Google API...', 'info')} className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900 font-bold flex items-center gap-1.5 transition">
                  G Google
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-zinc-500">
              New to our Luxury Range?{' '}
              <button type="button" onClick={() => setAuthMode('signup')} className="font-bold text-zinc-800 dark:text-white underline">
                Create Account
              </button>
            </p>
          </form>
        )}

        {/* SIGNUP MODE */}
        {authMode === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Create Luxury Account</h2>
              <p className="text-xs text-zinc-400">Join our premium concierge program</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Full Name</label>
                <div className="relative">
                  <input
                    id="signup-name-input"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Email Address</label>
                <div className="relative">
                  <input
                    id="signup-email-input"
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Mobile Number</label>
                <div className="relative">
                  <input
                    id="signup-phone-input"
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Bespoke Password</label>
                <div className="relative">
                  <input
                    id="signup-password-input"
                    type="password"
                    required
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>

                {/* Password Strength Meter UI */}
                {password && (
                  <div className="space-y-1 pt-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-zinc-400 uppercase">Strength:</span>
                      <span className="text-zinc-650 dark:text-zinc-300">{strength.label}</span>
                    </div>
                    <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className={`h-full ${strength.color} transition-all duration-350`} style={{ width: `${strength.pct}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition text-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>Send Verification OTP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <p className="text-center text-xs text-zinc-500">
              Already have an elite account?{' '}
              <button type="button" onClick={() => setAuthMode('login')} className="font-bold text-zinc-800 dark:text-white underline">
                Sign In
              </button>
            </p>
          </form>
        )}

        {/* FORGOT PASSWORD */}
        {authMode === 'forgot' && (
          <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
            <button type="button" onClick={() => setAuthMode('login')} className="text-xs font-bold text-zinc-400 hover:text-zinc-700 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
            </button>

            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Forgot Password</h2>
              <p className="text-xs text-zinc-400">Submit your registered credentials to initiate recovery</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Registered Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none"
                />
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition text-xs flex items-center justify-center"
            >
              Dispatched Recovery Code
            </button>
          </form>
        )}

        {/* OTP VERIFICATION */}
        {authMode === 'otp' && (
          <form onSubmit={handleOtpVerify} className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">OTP Verification</h2>
              <p className="text-xs text-zinc-400">Enter the 4-digit code dispatched to your credentials. Simulated passcode is: 1234</p>
            </div>

            <div className="flex justify-center gap-3.5 py-4">
              {otpCode.map((val, idx) => (
                <input
                  key={idx}
                  id={`otp-input-${idx}`}
                  type="text"
                  maxLength="1"
                  value={val}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-12 h-14 border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-900 rounded-xl text-center text-lg font-black text-zinc-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition text-xs flex items-center justify-center"
            >
              Verify OTP Code
            </button>

            <div className="text-center text-xs text-zinc-550">
              {otpTimer > 0 ? (
                <span>Resend OTP in <span className="font-bold">{otpTimer}s</span></span>
              ) : (
                <button type="button" onClick={() => setOtpTimer(60)} className="font-bold text-zinc-900 dark:text-white underline">
                  Resend Code Now
                </button>
              )}
            </div>
          </form>
        )}

        {/* EMAIL RESET VERIFICATION INTERIM */}
        {authMode === 'verification' && (
          <div className="space-y-6 text-center py-6">
            <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full w-14 h-14 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold">Check Your Mailbox</h2>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                We have transmitted a secure credentials reset passcode link. Follow the directions in your inbox to proceed.
              </p>
            </div>
            <button
              onClick={() => setAuthMode('login')}
              className="px-6 py-2.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl text-xs font-bold transition"
            >
              Back to Sign In
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
