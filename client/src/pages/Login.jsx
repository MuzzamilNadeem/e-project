import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLoginSuccess, switchToRegister, switchToForgot, showMessage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:3000/login', { email, password });

      // Store token + user so the app knows who's logged in after refresh
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      showMessage && showMessage(res.data.message, "success");
      onLoginSuccess && onLoginSuccess(res.data.user);

      setEmail("");
      setPassword("");
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed. Try again.";
      showMessage && showMessage(msg, "error");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

          <div className="flex flex-col items-center mb-6">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="w-5 h-5">
                <path d="M12 2L14 9L21 9L15.5 13.5L17.5 21L12 16.5L6.5 21L8.5 13.5L3 9L10 9L12 2Z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold text-slate-800">Account Login</h1>
            <p className="text-xs text-slate-400 mt-1">Sign in to your EventSphere account</p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Email Address</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                placeholder="name@example.com"
                required
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Password</label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <p
            onClick={switchToForgot}
            className="text-xs text-blue-600 text-right mt-2 cursor-pointer hover:underline"
          >
            Forgot password?
          </p>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium py-2.5 hover:opacity-90 transition shadow-sm disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>

          <p className="mt-4 text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <span
              onClick={switchToRegister}
              className="text-blue-600 font-medium cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}