import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx"; // Twandukuye uyu mutima hano
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import CustomersPage from "./pages/CustomersPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import SalesPage from "./pages/SalesPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

function AppContent() {
  const { isAuthenticated, logout, loading } = useAuth(); // Gufata amakuru ya login rusange
  const [activeTab, setActiveTab] = useState("Dashboard");

  // Guhagarika rendering niba sisitemu ikiri kureba niba hari uwinjiye mu kura (localStorage)
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 text-sm font-mono tracking-wider">
        SYNCHRONIZING SECURE SESSION MATRIX...
      </div>
    );
  }

  // Niba nta muntu uri logged in, mwereke LoginPage yawe weza
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const handleLogout = () => {
    logout(); // Ihanagura localStorage toka binyuze kuri Context
    setActiveTab("Dashboard");
  };

  // Exact validation array item mapping required by Menu Bar evaluation guidelines
  const menuItems = ["Dashboard", "Customers", "Products", "Sales", "Reports"];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Structural Responsive Navigation Sidebar Container */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-2">
            <h1 className="text-xl font-black tracking-tight text-white">DAB Enterprise</h1>
          </div>

          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition text-left whitespace-nowrap w-full ${
                  activeTab === item 
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-800/80 mt-4 md:mt-0">
          <button 
            onClick={handleLogout}
            className="w-full px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 hover:text-red-300 transition text-left"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Dynamic Main Workspace Renderer Screen */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
        {activeTab === "Dashboard" && <DashboardPage />}
        {activeTab === "Customers" && <CustomersPage />}
        {activeTab === "Products" && <ProductsPage />}
        {activeTab === "Sales" && <SalesPage />}
        {activeTab === "Reports" && <ReportsPage />}
      </main>

    </div>
  );
}

// Export default i-wrappinga byose muri AuthProvider kugira ngo useAuth() ikore neza
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}