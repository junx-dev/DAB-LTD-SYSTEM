import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function CustomersPage() {
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    Gender: "Male",
    Telephone: "",
    Address: "",
    RegistrationDate: new Date().toISOString().split("T")[0]
  });
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCustomers = async () => {
    try {
      const response = await api.get("/customers");
      setRows(response.data);
    } catch (err) {
      setError("Failed to fetch customer index records from BMS.");
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.post("/customers", form);
      setMessage("Customer registered into BMS successfully!");
      setForm({
        FirstName: "",
        LastName: "",
        Gender: "Male",
        Telephone: "",
        Address: "",
        RegistrationDate: new Date().toISOString().split("T")[0]
      });
      loadCustomers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save customer profile.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black tracking-tight text-white">Customer Management</h2>
        <p className="text-slate-400 text-sm">Register new customer profiles and view registered consumers above table</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 items-end">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>First Name</span>
          <input 
            type="text" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.FirstName} 
            onChange={(e) => setForm({ ...form, FirstName: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Last Name</span>
          <input 
            type="text" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.LastName} 
            onChange={(e) => setForm({ ...form, LastName: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Gender</span>
          <select 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Gender} 
            onChange={(e) => setForm({ ...form, Gender: e.target.value })}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Telephone</span>
          <input 
            type="text" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Telephone} 
            onChange={(e) => setForm({ ...form, Telephone: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Physical Address</span>
          <input 
            type="text" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Address} 
            onChange={(e) => setForm({ ...form, Address: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Registration Date</span>
          <input 
            type="date" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.RegistrationDate} 
            onChange={(e) => setForm({ ...form, RegistrationDate: e.target.value })} 
          />
        </label>
        <div className="sm:col-span-2 md:col-span-3 flex justify-between border-t border-slate-800/60 pt-4 mt-2 items-center">
          <button type="submit" className="rounded-xl bg-indigo-600 text-white px-6 py-3 text-sm font-bold shadow-md hover:bg-indigo-500 transition">
            Save Profile
          </button>
          {message && <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl font-medium">{message}</span>}
          {error && <span className="text-xs text-red-400 bg-red-500/10 px-3 py-1.5 rounded-xl font-medium">{error}</span>}
        </div>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-sm border-collapse text-left">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Full Name</th>
              <th className="px-6 py-4">Gender</th>
              <th className="px-6 py-4">Telephone</th>
              <th className="px-6 py-4">Address</th>
              <th className="px-6 py-4">Registration Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-200">
            {rows.map((row) => (
              <tr key={row.CustomerID} className="hover:bg-slate-800/30 transition">
                <td className="px-6 py-4 text-indigo-400 font-mono text-xs">#{row.CustomerID}</td>
                <td className="px-6 py-4 font-semibold">{row.FirstName} {row.LastName}</td>
                <td className="px-6 py-4">{row.Gender}</td>
                <td className="px-6 py-4 font-mono text-xs text-slate-300">{row.Telephone}</td>
                <td className="px-6 py-4 text-slate-400">{row.Address}</td>
                <td className="px-6 py-4 text-xs text-slate-400">{new Date(row.RegistrationDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}