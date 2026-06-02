import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function ProductsPage() {
  const [form, setForm] = useState({
    ProductCode: "",
    ProductName: "",
    Category: "Computers",
    Price: "",
    Quantity: "",
    Supplier: "",
    AddedDate: new Date().toISOString().split("T")[0]
  });
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadProducts = async () => {
    try {
      const response = await api.get("/products");
      setRows(response.data);
    } catch (err) {
      setError("Failed to synchronize inventory parameters.");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.post("/products", form);
      setMessage("Product cataloged into storage matrix successfully.");
      setForm({
        ProductCode: "",
        ProductName: "",
        Category: "Computers",
        Price: "",
        Quantity: "",
        Supplier: "",
        AddedDate: new Date().toISOString().split("T")[0]
      });
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Product code duplication or database fault.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black tracking-tight text-white">Product Management</h2>
        <p className="text-slate-400 text-sm">Add stock items and view active warehouses levels</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4 items-end">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Product Code (PK)</span>
          <input 
            type="text" 
            required 
            placeholder="e.g. PR004" 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.ProductCode} 
            onChange={(e) => setForm({ ...form, ProductCode: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Product Name</span>
          <input 
            type="text" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.ProductName} 
            onChange={(e) => setForm({ ...form, ProductName: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Category Class</span>
          <select 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Category} 
            onChange={(e) => setForm({ ...form, Category: e.target.value })}
          >
            <option value="Computers">Computers</option>
            <option value="Phones">Phones</option>
            <option value="Printers">Printers</option>
            <option value="Accessories">Accessories</option>
          </select>
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Retail Price (RWF)</span>
          <input 
            type="number" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Price} 
            onChange={(e) => setForm({ ...form, Price: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Stock Quantity</span>
          <input 
            type="number" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Quantity} 
            onChange={(e) => setForm({ ...form, Quantity: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Supplier Target</span>
          <input 
            type="text" 
            placeholder="Optional supplier field"
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.Supplier} 
            onChange={(e) => setForm({ ...form, Supplier: e.target.value })} 
          />
        </label>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider sm:col-span-2">
          <span>Added Date</span>
          <input 
            type="date" 
            required 
            className="mt-2 w-full rounded-xl border border-slate-800 px-4 py-3 bg-slate-950 text-white text-sm focus:border-indigo-500 outline-none transition" 
            value={form.AddedDate} 
            onChange={(e) => setForm({ ...form, AddedDate: e.target.value })} 
          />
        </label>
        
        <div className="sm:col-span-2 md:col-span-4 flex justify-between border-t border-slate-800/60 pt-4 mt-2 items-center">
          <button type="submit" className="rounded-xl bg-indigo-600 text-white px-6 py-3 text-sm font-bold shadow-md hover:bg-indigo-500 transition">
            Catalog Item
          </button>
          {message && <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl font-medium">{message}</span>}
          {error && <span className="text-xs text-red-400 bg-red-500/10 px-3 py-1.5 rounded-xl font-medium">{error}</span>}
        </div>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-sm border-collapse text-left">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Code</th>
              <th className="px-6 py-4">Product Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Quantity Left</th>
              <th className="px-6 py-4">Supplier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-200">
            {rows.map((row) => (
              <tr key={row.ProductCode} className="hover:bg-slate-800/30 transition">
                <td className="px-6 py-4 text-indigo-400 font-mono text-xs">{row.ProductCode}</td>
                <td className="px-6 py-4 font-semibold">{row.ProductName}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-medium">{row.Category}</span>
                </td>
                <td className="px-6 py-4 font-bold text-emerald-400">{Number(row.Price).toLocaleString()} RWF</td>
                <td className="px-6 py-4">
                  {row.Quantity <= 0 ? (
                    <span className="px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">OUT OF STOCK</span>
                  ) : (
                    <span className="font-mono">{row.Quantity} units</span>
                  )}
                </td>
                <td className="px-6 py-4 text-slate-400 text-xs">{row.Supplier || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}