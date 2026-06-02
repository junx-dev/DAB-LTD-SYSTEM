import { useState } from "react";
import { useAuth } from "../context/AuthContext"; // Twongereyemo iyi hano
import api from "../api/client.js";

export default function LoginPage() {
  const { login } = useAuth(); // Twongereyemo uyu mutima ucunga session
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    // Payload ihuje neza n'ibyo backend iri kwakira (username na password)
    const payload = { username, password };

    try {
      if (isRegistering) {
        const res = await api.post("/auth/register", payload);
        setMessage(res.data.message || "Account initialized successfully! Proceed to sign in.");
        setIsRegistering(false);
        setPassword("");
      } else {
        const res = await api.post("/auth/login", payload);
        
        // Gukoresha global context login kugira ngo system yose ihite imenya uwinjiye
        login(res.data.user || { username }, res.data.token || "mock-valid-session");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication system failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 selection:bg-indigo-500 selection:text-white">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-white bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
            DAB Enterprise Ltd
          </h1>
          <p className="text-slate-400 text-sm font-medium">
            {isRegistering ? "Create System Account" : "Business Management System (BMS)"}
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold p-3.5 rounded-xl text-center">
            {error}
          </div>
        )}
        
        {message && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold p-3.5 rounded-xl text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 space-y-2">
            <span>Username</span>
            <input 
              type="text" 
              required 
              placeholder="e.g. admin"
              className="w-full normal-case tracking-normal rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white font-medium text-sm focus:outline-none focus:border-indigo-500 transition"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </label>

          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 space-y-2">
            <span>Password</span>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full normal-case tracking-normal rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white font-medium text-sm focus:outline-none focus:border-indigo-500 transition"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </label>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-95 text-white py-3 font-bold text-sm shadow-lg shadow-indigo-500/10 transition active:scale-[0.98]"
          >
            {loading ? "Processing..." : isRegistering ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError("");
              setMessage("");
            }}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition outline-none"
          >
            {isRegistering 
              ? "Already have an Account? Login " 
              : "Don't have an Account? Create Account"}
          </button>
        </div>

      </div>
    </div>
  );
}