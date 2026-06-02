import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function SalesPage() {
  const [form, setForm] = useState({
    CustomerID: "",
    ProductCode: "",
    QuantitySold: "",
    UnitPrice: "",
    SaleDate: new Date().toISOString().split("T")[0],
    PaymentStatus: "Pending"
  });
  const [rows, setRows] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null); // Tracks active transaction being updated

  const loadAllData = async () => {
    try {
      const [salesRes, custRes, prodRes] = await Promise.all([
        api.get("/sales"),
        api.get("/customers"),
        api.get("/products")
      ]);
      setRows(salesRes.data);
      setCustomers(custRes.data);
      setProducts(prodRes.data);
    } catch (err) {
      setError("Failed to synchronize active transactional datasets.");
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleProductSelect = (code) => {
    const selected = products.find((p) => p.ProductCode === code);
    setForm({ 
      ...form, 
      ProductCode: code, 
      UnitPrice: selected ? selected.Price : "" 
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      CustomerID: "",
      ProductCode: "",
      QuantitySold: "",
      UnitPrice: "",
      SaleDate: new Date().toISOString().split("T")[0],
      PaymentStatus: "Pending"
    });
  };

  const handleEditInit = (row) => {
    setError("");
    setMessage("");
    setEditingId(row.SaleID);
    
    // Format date vector safely to match HTML input tag specifications (YYYY-MM-DD)
    const formattedDate = row.SaleDate ? new Date(row.SaleDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0];
    
    setForm({
      CustomerID: row.CustomerID || "",
      ProductCode: row.ProductCode || "",
      QuantitySold: row.QuantitySold || "",
      UnitPrice: row.UnitPrice || "",
      SaleDate: formattedDate,
      PaymentStatus: row.PaymentStatus || "Pending"
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      if (editingId) {
        // Full Transaction Update Vector PUT Request
        await api.put(`/sales/${editingId}`, form);
        setMessage("Sale transaction ledger updated successfully!");
        setEditingId(null);
      } else {
        // Standard Creation POST Request Array
        await api.post("/sales", form);
        setMessage("Sale transaction successfully committed and stock deducted.");
      }
      
      // Reset State variables
      setForm({
        CustomerID: "",
        ProductCode: "",
        QuantitySold: "",
        UnitPrice: "",
        SaleDate: new Date().toISOString().split("T")[0],
        PaymentStatus: "Pending"
      });
      loadAllData();
    } catch (err) {
      setError(err.response?.data?.message || "Transaction update pipeline aborted.");
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const targetStatus = currentStatus === "Pending" ? "Paid" : "Pending";
      await api.put(`/sales/${id}`, { PaymentStatus: targetStatus });
      loadAllData();
    } catch (err) {
      setError("Failed to execute status change transition.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to remove this transaction? Inventory stock will be replenished.")) return;
    try {
      await api.delete(`/sales/${id}`);
      setMessage("Transaction purged from database successfully.");
      if (editingId === id) handleCancelEdit();
      loadAllData();
    } catch (err) {
      setError("Purge sequence aborted.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-white">Sales Ledger Pipeline</h2>
          <p className="text-slate-400 text-sm">Create, review, update payment states or delete an Sale Transaction</p>
        </div>
        {editingId && (
          <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider animate-pulse">
            Editing Mode Active: ID #{editingId}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 items-end shadow-2xl">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Customer</span>
          <select required className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-950 text-white text-sm outline-none transition focus:border-indigo-500" value={form.CustomerID} onChange={(e) => setForm({ ...form, CustomerID: e.target.value })}>
            <option value="">-- Select Client --</option>
            {customers.map(c => <option key={c.CustomerID} value={c.CustomerID}>{c.FirstName} {c.LastName}</option>)}
          </select>
        </label>
        
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Product SKU</span>
          <select required className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-950 text-white text-sm outline-none transition focus:border-indigo-500" value={form.ProductCode} onChange={(e) => handleProductSelect(e.target.value)}>
            <option value="">-- Select Product --</option>
            {products.map(p => <option key={p.ProductCode} value={p.ProductCode}>{p.ProductName} ({p.Quantity} available)</option>)}
          </select>
        </label>
        
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Quantity Sold</span>
          <input type="number" required min="1" className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-950 text-white text-sm outline-none transition focus:border-indigo-500" value={form.QuantitySold} onChange={(e) => setForm({ ...form, QuantitySold: e.target.value })} />
        </label>
        
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Unit Price (Read Only)</span>
          <input type="number" readOnly className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-850 text-slate-500 text-sm outline-none cursor-not-allowed" value={form.UnitPrice} />
        </label>
        
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Sale Date</span>
          <input type="date" required className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-950 text-white text-sm outline-none transition focus:border-indigo-500" value={form.SaleDate} onChange={(e) => setForm({ ...form, SaleDate: e.target.value })} />
        </label>
        
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Payment Status</span>
          <select className="mt-2 w-full rounded-xl border border-slate-800 px-3 py-3 bg-slate-950 text-white text-sm outline-none transition focus:border-indigo-500" value={form.PaymentStatus} onChange={(e) => setForm({ ...form, PaymentStatus: e.target.value })}>
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>
        </label>
        
        <div className="sm:col-span-2 md:col-span-3 lg:col-span-6 flex flex-col sm:flex-row gap-3 justify-between border-t border-slate-800/60 pt-4 mt-2 items-center w-full">
          <div className="flex gap-2">
            <button 
              type="submit" 
              className={`rounded-xl px-6 py-3 text-sm font-bold shadow-md transition ${
                editingId 
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-95" 
                  : "bg-gradient-to-r from-indigo-500 to-violet-600 text-white hover:opacity-95"
              }`}
            >
              {editingId ? "Update Transaction" : "Create Transaction"}
            </button>
            
            {editingId && (
              <button 
                type="button" 
                onClick={handleCancelEdit} 
                className="rounded-xl bg-slate-800 border border-slate-700 text-slate-300 px-5 py-3 text-sm font-bold hover:bg-slate-700 transition"
              >
                Cancel Edit
              </button>
            )}
          </div>
          
          <div className="flex flex-col items-end gap-1">
            {message && <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl font-medium border border-emerald-500/10">{message}</span>}
            {error && <span className="text-xs text-red-400 bg-red-500/10 px-3 py-1.5 rounded-xl font-medium border border-red-500/10">{error}</span>}
          </div>
        </div>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse text-left">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-4 py-4">Customer</th>
                <th className="px-4 py-4">Product</th>
                <th className="px-4 py-4">Qty</th>
                <th className="px-4 py-4">Total Amount</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-center">Actions Array</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {rows.map((row) => (
                <tr key={row.SaleID} className={`transition ${editingId === row.SaleID ? "bg-amber-500/5 hover:bg-amber-500/5" : "hover:bg-slate-800/30"}`}>
                  <td className="px-4 py-4 font-semibold">{row.FirstName} {row.LastName}</td>
                  <td className="px-4 py-4 text-indigo-400 font-medium">{row.ProductName}</td>
                  <td className="px-4 py-4 font-mono">{row.QuantitySold}</td>
                  <td className="px-4 py-4 text-emerald-400 font-bold">{Number(row.TotalAmount).toLocaleString()} RWF</td>
                  <td className="px-4 py-4 text-xs text-slate-400">{new Date(row.SaleDate).toLocaleDateString()}</td>
                  <td className="px-4 py-4">
                    <button 
                      onClick={() => handleToggleStatus(row.SaleID, row.PaymentStatus)} 
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                        row.PaymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {row.PaymentStatus} ⇆
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleEditInit(row)} 
                        className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-xl hover:bg-amber-500/20 transition font-bold"
                      >
                        Update
                      </button>
                      <button 
                        onClick={() => handleDelete(row.SaleID)} 
                        className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-xl hover:bg-red-500/20 transition font-bold"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center text-slate-500 text-sm">
                    No active sales logged in the storage engine matrix.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}