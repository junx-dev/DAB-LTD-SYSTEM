import { useEffect, useState } from "react";
import api from "../api/client.js";

export default function ReportsPage() {
  const [data, setData] = useState({ 
    summary: { totalSales: 0, availableProducts: 0, outOfStockProducts: 0, registeredCustomers: 0 }, 
    salesReport: [] 
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReport = async () => {
      try {
        const response = await api.get("/reports");
        setData(response.data);
      } catch (err) {
        setError("Failed to calculate global BMS metrics.");
      }
    };
    loadReport();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black tracking-tight text-white">Reports Engine</h2>
        <p className="text-slate-400 text-sm">Automated valuation indices for DAB Enterprise Ltd audit marking</p>
      </div>

      {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-xl w-max">{error}</p>}

      {/* Task 12 Required Core Summary Blocks */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sales</p>
          <p className="text-xl font-black text-emerald-400 mt-2">{Number(data.summary.totalSales).toLocaleString()} RWF</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Available Products</p>
          <p className="text-xl font-black text-indigo-400 mt-2">{data.summary.availableProducts} Types</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Out Of Stock Products</p>
          <p className="text-xl font-black text-red-400 mt-2">{data.summary.outOfStockProducts} Alerts</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Registered Customers</p>
          <p className="text-xl font-black text-violet-400 mt-2">{data.summary.registeredCustomers} Profiles</p>
        </div>
      </div>

      {/* Task 12 Layout Order Requirement Column Headings */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800">
          <h3 className="font-bold text-sm text-indigo-400 uppercase tracking-wider">Sales Report Sheet</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse text-left">
            <thead>
              <tr className="bg-slate-950 text-slate-500 text-xs font-bold tracking-wider border-b border-slate-800/40">
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Quantity Sold</th>
                <th className="px-6 py-4">Unit Price</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Sale Date</th>
                <th className="px-6 py-4">Payment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {data.salesReport.map((row, index) => (
                <tr key={index} className="hover:bg-slate-800/20 transition">
                  <td className="px-6 py-4 font-semibold">{row.CustomerName}</td>
                  <td className="px-6 py-4 text-indigo-400 font-medium">{row.ProductName}</td>
                  <td className="px-6 py-4 font-mono text-slate-400">{row.QuantitySold}</td>
                  <td className="px-6 py-4">{Number(row.UnitPrice).toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-emerald-400 font-bold">{Number(row.TotalAmount).toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-xs text-slate-400">{new Date(row.SaleDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                      row.PaymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {row.PaymentStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}