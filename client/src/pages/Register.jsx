import React, { useState } from 'react'
import axios from 'axios'

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Attendee");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/register",
        { name, email, password, role }
      );
      console.log(response);
      setName("");
      setEmail("");
      setPassword("");
      setRole("");
    }
    catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

          {/* Brand header, matching sidebar logo treatment */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="w-5 h-5">
                <path d="M12 2L14 9L21 9L15.5 13.5L17.5 21L12 16.5L6.5 21L8.5 13.5L3 9L10 9L12 2Z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold text-slate-800">Create your account</h1>
            <p className="text-xs text-slate-400 mt-1">Join EventSphere to manage or attend expos</p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Name</label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Password</label>
              <input
                type="password"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Role</label>
              <select
                name="role"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Attendee">Attendee</option>
                <option value="Exhibitor">Exhibitor</option>
                <option value="Admin/Organizer">Admin / Organizer</option>
              </select>
            </div>
          </div>

          {/* Info note, styled like the pill/badge language used elsewhere in the UI */}
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2">
            <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <p className="text-xs text-emerald-700 leading-relaxed">
              <span className="font-semibold">Secure by default —</span> passwords are encrypted and stored securely.
            </p>
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium py-2.5 hover:opacity-90 transition shadow-sm"
          >
            Register
          </button>

          <button
            type="button"
            className="mt-2 w-full rounded-lg border border-slate-200 text-slate-600 text-sm font-medium py-2.5 hover:bg-slate-50 transition"
          >
            Already have an account? Log in
          </button>
        </div>
      </form>
    </div>
  )
}

export default Register