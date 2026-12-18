import React, { createContext, useContext, useMemo, useState } from "react";
import { HashRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";
import * as Pages from "./pages";

export const AuthContext = createContext(null);
export function useAuth() { return useContext(AuthContext); }

function Layout({ children }) {
  const { logout } = useAuth();
  const links = [
    ["/dashboard","Overview","⌂"],["/accounts","Accounts","◫"],["/internal-transfer","Transfers","⇄"],
    ["/bills","Bill Pay","◎"],["/transactions","Transactions","≋"],["/statements","Statements","▤"],
    ["/profile","Profile","○"],["/support","Support","?"]
  ];
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">C</div>
        <div className="brand-name">Banking System</div>
        <div className="topbar-meta">Secure corporate services · Demo workspace</div>
        <button className="btn btn-sm logout-btn" onClick={logout}>Logout</button>
      </header>
      <div className="layout-grid">
        <aside className="sidebar">
          <div className="sidebar-label">BANKING SERVICES</div>
          <nav className="side-nav">
            {links.map(([to,label,icon]) => (
              <NavLink key={to} to={to} title={label}>
                <span className="nav-icon">{icon}</span>{label}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-secure"><span></span>Protected session</div>
        </aside>
        <main className="main-content"><div className="page-wrap">{children}</div></main>
      </div>
    </div>
  );
}

function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("bankUser");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const value = useMemo(() => ({
    user,
    login: (nextUser) => { localStorage.setItem("bankUser", JSON.stringify(nextUser)); setUser(nextUser); },
    logout: () => { localStorage.removeItem("bankUser"); setUser(null); }
  }), [user]);

  return (
    <AuthContext.Provider value={value}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
          <Route path="/register" element={<Pages.Registration />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Pages.Login />} />
          <Route path="/dashboard" element={<Protected><Pages.Dashboard /></Protected>} />
          <Route path="/accounts" element={<Protected><Pages.AccountSummary /></Protected>} />
          <Route path="/internal-transfer" element={<Protected><Pages.InternalTransfer /></Protected>} />
          <Route path="/external-transfer" element={<Protected><Pages.ExternalTransfer /></Protected>} />
          <Route path="/bills" element={<Protected><Pages.BillPayment /></Protected>} />
          <Route path="/transactions" element={<Protected><Pages.TransactionHistory /></Protected>} />
          <Route path="/statements" element={<Protected><Pages.DownloadStatements /></Protected>} />
          <Route path="/profile" element={<Protected><Pages.ProfileManagement /></Protected>} />
          <Route path="/password" element={<Protected><Pages.ChangePassword /></Protected>} />
          <Route path="/beneficiaries" element={<Protected><Pages.BeneficiaryManagement /></Protected>} />
          <Route path="/loans" element={<Protected><Pages.LoanApplication /></Protected>} />
          <Route path="/fixed-deposit" element={<Protected><Pages.FixedDeposit /></Protected>} />
          <Route path="/support" element={<Protected><Pages.CustomerSupport /></Protected>} />
        </Routes>
      </HashRouter>
    </AuthContext.Provider>
  );
}
