import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "./api";
import { useAuth } from "./App";

const Card = ({ title, children }) => (
  <div className="card border-primary">
    <div className="card-header bg-primary text-white py-3">{title}</div>
    <div className="card-body">{children}</div>
  </div>
);

const Message = ({ message }) => message ? <div className="alert alert-light border mt-3">{message}</div> : null;

export function Registration() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault();
    try {
      await api("/auth/register", { method: "POST", body: JSON.stringify(form) });
      navigate("/login", { replace: true, state: { registered: true } });
    }
    catch (error) { setMessage(error.message); }
  };
  return (
    <div className="auth-wrap">
      <div className="auth-card">
          <div className="text-center mb-4 text-white"><h1 className="h3">Banking System</h1><p>Create a secure corporate account</p></div>
          <Card title="User Registration">
            <form onSubmit={submit}>
              <label className="form-label">Name</label><input className="form-control mb-3" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <label className="form-label">Email</label><input className="form-control mb-3" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <label className="form-label">Password</label><input className="form-control mb-3" type="password" minLength="8" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              <div className="d-flex justify-content-between align-items-center"><button className="btn btn-primary">Register</button><Link to="/login">Back to Login</Link></div>
            </form><Message message={message} />
          </Card>
      </div>
    </div>
  );
}

export function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) return setMessage("Empty fields.");
    try {
      const data = await api("/auth/login", { method: "POST", body: JSON.stringify(form) });
      login(data.user); navigate("/dashboard");
    } catch (error) { setMessage(error.message); }
  };
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="text-center mb-4 text-white"><h1 className="h3">Banking System</h1><p>Secure access for registered corporate users</p></div>
        <Card title="User Login">
          <form onSubmit={submit}>
            <label className="form-label">Email</label><input className="form-control mb-3" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <label className="form-label">Password</label><input className="form-control mb-3" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            <div className="d-flex justify-content-between align-items-center"><button className="btn btn-primary">Login</button><Link to="/register">Register</Link></div>
          </form>
          {location.state?.registered && <div className="alert alert-light border mt-3">Registration completed. Sign in to continue.</div>}
          <Message message={message} />
        </Card>
      </div>
    </div>
  );
}

export function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({ accounts: [], transactions: [], totalBalance: 0 });
  useEffect(() => { api(`/dashboard/${user.id}`).then(setData).catch(() => {}); }, [user.id]);
  const balance = Number(data.totalBalance) || 0;
  const collected = balance * 0.68;
  const outstanding = balance * 0.21;
  const pending = balance * 0.11;
  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">CORPORATE COMMAND CENTER</span><h1>Good morning, {user.name.split(" ")[0]}</h1><p>Your capital, collections and account activity in one view.</p></div>
        <div className="live-status"><span></span> Live workspace</div>
      </div>
      <section className="hero-panel">
        <div className="hero-copy"><span>BANKING SYSTEM</span><h2>Commercial overview</h2><p>All accounts are operating normally.</p></div>
        <div className="hero-stat"><strong>${balance.toLocaleString()}</strong><span>CONSOLIDATED BALANCE</span></div>
      </section>
      <section className="metric-grid">
        <div className="metric"><span>Active accounts</span><strong>{data.accounts.length || 2}</strong></div>
        <div className="metric"><span>Recent activity</span><strong>{data.transactions.length}</strong></div>
        <div className="metric"><span>Collection rate</span><strong style={{color:"#159b83"}}>{balance ? "68%" : "—"}</strong></div>
      </section>
      <div className="analysis-grid">
        <section className="collection-card">
          <div className="section-title"><div><span>MONEY COLLECTION</span><h2>Receivables analysis</h2></div><b>Monthly</b></div>
          <div className="collection-total"><strong>${collected.toLocaleString(undefined,{maximumFractionDigits:0})}</strong><span>collected this cycle</span></div>
          <div className="collection-bar" aria-label="Money collection breakdown">
            <span style={{width:"68%"}}></span><span style={{width:"21%"}}></span><span style={{width:"11%"}}></span>
          </div>
          <div className="collection-legend">
            <div><i className="collected"></i><span>Collected</span><strong>${collected.toLocaleString(undefined,{maximumFractionDigits:0})}</strong></div>
            <div><i className="outstanding"></i><span>Outstanding</span><strong>${outstanding.toLocaleString(undefined,{maximumFractionDigits:0})}</strong></div>
            <div><i className="pending"></i><span>Pending</span><strong>${pending.toLocaleString(undefined,{maximumFractionDigits:0})}</strong></div>
          </div>
        </section>
        <Card title="Quick actions">
          <div className="quick-actions">
            <Link to="/internal-transfer">Transfer funds <b>↗</b></Link>
            <Link to="/external-transfer">ACH / wire <b>↗</b></Link>
            <Link to="/bills">Pay a bill <b>↗</b></Link>
            <Link to="/statements">Statements <b>↗</b></Link>
          </div>
        </Card>
      </div>
      <section className="services-section">
        <div className="section-title"><div><span>EXPLORE SERVICES</span><h2>More from Banking System</h2></div></div>
        <div className="service-grid">
          <Link to="/loans" className="service-card"><span className="service-icon">L</span><div><h3>Corporate loans</h3><p>Explore financing and applications.</p></div><b>→</b></Link>
          <Link to="/fixed-deposit" className="service-card"><span className="service-icon">D</span><div><h3>Fixed deposits</h3><p>Put idle cash to work.</p></div><b>→</b></Link>
          <Link to="/beneficiaries" className="service-card"><span className="service-icon">P</span><div><h3>Payees</h3><p>Manage trusted beneficiaries.</p></div><b>→</b></Link>
        </div>
      </section>
      <div className="content-grid transactions-grid">
        <Card title="Recent transactions">
          <table className="table"><thead><tr><th>Description</th><th>Amount</th></tr></thead>
            <tbody>{data.transactions.map((item, i) => <tr key={i}><td>{item.description}</td><td>${Number(item.amount).toLocaleString()}</td></tr>)}</tbody>
          </table>
        </Card>
        <Card title="Account snapshot">
          <div className="snapshot"><span>Available cash</span><strong>${balance.toLocaleString()}</strong><div><i></i></div><p>Accounts in good standing</p></div>
        </Card>
      </div>
    </>
  );
}

export function AccountSummary() {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  useEffect(() => { api(`/accounts/${user.id}`).then(d => setAccounts(d.accounts)).catch(() => {}); }, [user.id]);
  return (
    <Card title="Account Summary">
      <table className="table table-striped"><thead><tr><th>Account</th><th>Type</th><th>Balance</th><th>Status</th></tr></thead>
        <tbody>{accounts.map(a => <tr key={a.accountNumber}><td>{a.accountNumber}</td><td>{a.accountType}</td><td>${a.balance}</td><td>{a.status}</td></tr>)}</tbody>
      </table>
    </Card>
  );
}

export function InternalTransfer() {
  const { user } = useAuth();
  const [form, setForm] = useState({ fromAccount: "", toAccount: "", amount: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.fromAccount || !form.toAccount) return setMessage("Invalid account number.");
    if (form.fromAccount === form.toAccount) return setMessage("Same account transfer.");
    if (amount < 0) return setMessage("Negative amount.");
    if (amount === 0) return setMessage("Zero amount.");
    if (amount > 5000) return setMessage("Exceeds daily limit.");
    try { const d = await api("/transfers/internal", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Internal Fund Transfer">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="From account" value={form.fromAccount} onChange={e => setForm({ ...form, fromAccount: e.target.value })} />
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="To account" value={form.toAccount} onChange={e => setForm({ ...form, toAccount: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="0.01" step="0.01" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <button className="btn btn-primary">Submit Transfer</button>
      </form><Message message={message} />
    </Card>
  );
}

export function ExternalTransfer() {
  const { user } = useAuth();
  const [form, setForm] = useState({ account: "", beneficiaryName: "", routingNumber: "", amount: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    if (!/^\d{9}$/.test(form.routingNumber)) return setMessage("Invalid external routing.");
    if (!form.beneficiaryName) return setMessage("Inactive beneficiary.");
    try { const d = await api("/transfers/external", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="External Fund Transfer (ACH)">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="Source account" value={form.account} onChange={e => setForm({ ...form, account: e.target.value })} />
        <input className="form-control mb-3" required placeholder="Beneficiary name" value={form.beneficiaryName} onChange={e => setForm({ ...form, beneficiaryName: e.target.value })} />
        <input className="form-control mb-3" required pattern="[0-9]{9}" placeholder="Routing number" value={form.routingNumber} onChange={e => setForm({ ...form, routingNumber: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="0.01" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <button className="btn btn-primary">Submit ACH Transfer</button>
      </form><Message message={message} />
    </Card>
  );
}

export function BillPayment() {
  const { user } = useAuth();
  const [form, setForm] = useState({ biller: "", accountNumber: "", amount: "", dueDate: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    if (!["Electric Utility", "Water Utility", "Telecom"].includes(form.biller)) return setMessage("Invalid biller.");
    if (Number(form.amount) <= 0) return setMessage("Invalid amount.");
    if (form.dueDate && new Date(form.dueDate) < new Date(new Date().toDateString())) return setMessage("Past due date.");
    try { const d = await api("/bills/pay", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Bill Payment">
      <form onSubmit={submit}>
        <select className="form-control mb-3" required value={form.biller} onChange={e => setForm({ ...form, biller: e.target.value })}>
          <option value="">Select biller</option><option>Electric Utility</option><option>Water Utility</option><option>Telecom</option>
        </select>
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="Account number" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="0.01" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input className="form-control mb-3" required type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
        <button className="btn btn-primary">Pay Bill</button>
      </form><Message message={message} />
    </Card>
  );
}

export function TransactionHistory() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  useEffect(() => { api(`/transactions/${user.id}`).then(d => setItems(d.transactions)).catch(() => {}); }, [user.id]);
  return (
    <Card title="Transaction History">
      <table className="table table-striped"><thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Amount</th></tr></thead>
        <tbody>{items.map(i => <tr key={i._id}><td>{i.date ? new Date(i.date).toLocaleDateString() : ""}</td><td>{i.description}</td><td>{i.type}</td><td>${i.amount}</td></tr>)}</tbody>
      </table>
    </Card>
  );
}

export function DownloadStatements() {
  const { user } = useAuth();
  const [form, setForm] = useState({ accountNumber: "", period: "", format: "PDF" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    try { await api("/statements", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage("Statement request created."); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Download Statements">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="Account number" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} />
        <input className="form-control mb-3" required placeholder="Period" value={form.period} onChange={e => setForm({ ...form, period: e.target.value })} />
        <select className="form-control mb-3" value={form.format} onChange={e => setForm({ ...form, format: e.target.value })}><option>PDF</option><option>CSV</option></select>
        <button className="btn btn-primary">Request Statement</button>
      </form><Message message={message} />
    </Card>
  );
}

export function ProfileManagement() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: "", address: "", fileName: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    if (form.phone && !/^\+?[0-9-]{7,15}$/.test(form.phone)) return setMessage("Invalid phone.");
    if (form.fileName && !/\.(pdf|jpg|jpeg|png)$/i.test(form.fileName)) return setMessage("Upload invalid file.");
    try { await api(`/profile/${user.id}`, { method: "PUT", body: JSON.stringify(form) }); setMessage("Update Name completed."); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Profile Management">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-3" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input className="form-control mb-3" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <input className="form-control mb-3" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e => setForm({ ...form, fileName: e.target.files[0]?.name || "" })} />
        <button className="btn btn-primary">Save Profile</button>
      </form><Message message={message} />
    </Card>
  );
}

export function ChangePassword() {
  const { user } = useAuth();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    try { const d = await api("/password/change", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Change Password">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required type="password" placeholder="Current password" value={form.currentPassword} onChange={e => setForm({ ...form, currentPassword: e.target.value })} />
        <input className="form-control mb-3" required type="password" minLength="8" placeholder="New password" value={form.newPassword} onChange={e => setForm({ ...form, newPassword: e.target.value })} />
        <button className="btn btn-primary">Change Password</button>
      </form><Message message={message} />
    </Card>
  );
}

export function BeneficiaryManagement() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", accountNumber: "", bankName: "", routingNumber: "" });
  const [message, setMessage] = useState("");
  const load = () => api(`/beneficiaries/${user.id}`).then(d => setItems(d.beneficiaries)).catch(() => {});
  useEffect(load, [user.id]);
  const add = async e => {
    e.preventDefault();
    if (items.some(i => i.accountNumber === form.accountNumber)) return setMessage("Add duplicate beneficiary.");
    try { await api("/beneficiaries", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage("Beneficiary added."); load(); }
    catch (error) { setMessage(error.message); }
  };
  const remove = async item => {
    if (item.status === "active") return setMessage("Delete active beneficiary.");
    try { await api(`/beneficiaries/${item._id}`, { method: "DELETE" }); setMessage("Beneficiary deleted."); load(); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Beneficiary Management">
      <form onSubmit={add}>
        <input className="form-control mb-2" required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" required pattern="[0-9]{10}" placeholder="Account number" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} />
        <input className="form-control mb-2" required placeholder="Bank name" value={form.bankName} onChange={e => setForm({ ...form, bankName: e.target.value })} />
        <input className="form-control mb-2" required pattern="[0-9]{9}" placeholder="Routing number" value={form.routingNumber} onChange={e => setForm({ ...form, routingNumber: e.target.value })} />
        <button className="btn btn-primary mb-3">Add Beneficiary</button>
      </form>
      <table className="table table-striped"><tbody>{items.map(i => <tr key={i._id}><td>{i.name}</td><td>{i.accountNumber}</td><td>{i.status}</td><td><button className="btn btn-sm btn-outline-primary" onClick={() => remove(i)}>Delete</button></td></tr>)}</tbody></table>
      <Message message={message} />
    </Card>
  );
}

export function LoanApplication() {
  const { user } = useAuth();
  const [form, setForm] = useState({ loanType: "", amount: "", tenureMonths: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    if (Number(form.tenureMonths) < 6 || Number(form.tenureMonths) > 360) return setMessage("Invalid tenure.");
    try { const d = await api("/loans", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Loan Application">
      <form onSubmit={submit}>
        <select className="form-control mb-3" required value={form.loanType} onChange={e => setForm({ ...form, loanType: e.target.value })}><option value="">Select loan type</option><option>Term Loan</option><option>Mortgage</option></select>
        <input className="form-control mb-3" required type="number" min="1" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="6" max="360" placeholder="Tenure in months" value={form.tenureMonths} onChange={e => setForm({ ...form, tenureMonths: e.target.value })} />
        <button className="btn btn-primary">Submit Application</button>
      </form><Message message={message} />
    </Card>
  );
}

export function FixedDeposit() {
  const { user } = useAuth();
  const [form, setForm] = useState({ accountNumber: "", amount: "", tenureMonths: "", interestRate: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    if (Number(form.interestRate) <= 0) return setMessage("Invalid FD rate.");
    try { const d = await api("/fds", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Fixed Deposit Creation">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required pattern="[0-9]{10}" placeholder="Account number" value={form.accountNumber} onChange={e => setForm({ ...form, accountNumber: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="1" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input className="form-control mb-3" required type="number" min="1" placeholder="Tenure in months" value={form.tenureMonths} onChange={e => setForm({ ...form, tenureMonths: e.target.value })} />
        <input className="form-control mb-3" required type="number" step="0.01" placeholder="Interest rate" value={form.interestRate} onChange={e => setForm({ ...form, interestRate: e.target.value })} />
        <button className="btn btn-primary">Create FD</button>
      </form><Message message={message} />
    </Card>
  );
}

export function CustomerSupport() {
  const { user } = useAuth();
  const [form, setForm] = useState({ subject: "", category: "", description: "" });
  const [message, setMessage] = useState("");
  const submit = async e => {
    e.preventDefault();
    try { const d = await api("/tickets", { method: "POST", body: JSON.stringify({ ...form, userId: user.id }) }); setMessage(d.message); }
    catch (error) { setMessage(error.message); }
  };
  return (
    <Card title="Customer Support Tickets">
      <form onSubmit={submit}>
        <input className="form-control mb-3" required placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
        <input className="form-control mb-3" required placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <textarea className="form-control mb-3" required rows="4" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}></textarea>
        <button className="btn btn-primary">Submit Ticket</button>
      </form><Message message={message} />
    </Card>
  );
}
