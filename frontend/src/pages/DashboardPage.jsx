import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({ totalSales: 0, availableProducts: 0, outOfStockProducts: 0, registeredCustomers: 0 });

  useEffect(() => {
    api.get("/reports")
      .then(res => setMetrics(res.data.summary || { totalSales: 0, availableProducts: 0, outOfStockProducts: 0, registeredCustomers: 0 }))
      .catch(() => console.log("Direct pipeline syncing error. Using static initial arrays."));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black tracking-tight text-white">Dashboard </h2>

      </div>

      <div className="bg-gradient-to-br from-indigo-900/40 via-slate-900 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-1">Welcome to DAB Enterprise LTD Admin Home Page</h3>
        <p className="text-slate-400 text-sm max-w-2xl"></p>      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gross Sales Flow</p>
          <p className="text-xl font-black text-emerald-400 mt-1">{Number(metrics.totalSales).toLocaleString()} RWF</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Inventory</p>
          <p className="text-xl font-black text-indigo-400 mt-1">{metrics.availableProducts} Items</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Deficits</p>
          <p className="text-xl font-black text-red-400 mt-1">{metrics.outOfStockProducts} Out</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Client Records</p>
          <p className="text-xl font-black text-violet-400 mt-1">{metrics.registeredCustomers} Accounts</p>
        </div>
      </div>
    </div>
  );
}