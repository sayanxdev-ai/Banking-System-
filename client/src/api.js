const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "";
const demoMode = import.meta.env.PROD && !configuredApiUrl;

const demoAccounts = [
  { accountNumber: "1000000001", accountType: "Operating", balance: 25000, status: "active" },
  { accountNumber: "1000000002", accountType: "Reserve", balance: 12000, status: "active" }
];

const demoTransactions = [
  { _id: "tx-1", description: "Customer payment", amount: 5000, type: "credit" },
  { _id: "tx-2", description: "Vendor payment", amount: 1250, type: "debit" }
];

function demoResponse(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  if (path === "/auth/register" && method === "POST") {
    const users = JSON.parse(localStorage.getItem("bankDemoUsers") || "[]");
    if (users.some(user => user.email.toLowerCase() === body.email.toLowerCase())) {
      throw new Error("Email is already registered.");
    }
    const user = { id: `demo-${Date.now()}`, name: body.name, email: body.email, password: body.password };
    users.push(user);
    localStorage.setItem("bankDemoUsers", JSON.stringify(users));
    return { success: true, user: { id: user.id, name: user.name, email: user.email } };
  }

  if (path === "/auth/login" && method === "POST") {
    const users = JSON.parse(localStorage.getItem("bankDemoUsers") || "[]");
    const demoSeed = { id: "seed-user", name: "Alex Morgan", email: "alex.morgan@example.com", password: "Password1!" };
    const user = [demoSeed, ...users].find(item =>
      item.email.toLowerCase() === body.email?.toLowerCase() && item.password === body.password
    );
    if (!user) throw new Error("Invalid email or password.");
    return { success: true, user: { id: user.id, name: user.name, email: user.email } };
  }

  if (path.startsWith("/dashboard/")) {
    return { success: true, accounts: demoAccounts, transactions: demoTransactions, totalBalance: 37000 };
  }
  if (path.startsWith("/accounts/")) return { success: true, accounts: demoAccounts };
  if (path.startsWith("/transactions/")) return { success: true, transactions: demoTransactions };
  if (path.startsWith("/beneficiaries/") && method === "GET") {
    return { success: true, beneficiaries: [] };
  }
  if (method !== "GET") {
    return { success: true, message: "Demo action completed." };
  }
  return { success: true };
}

export async function api(path, options = {}) {
  if (demoMode) return demoResponse(path, options);

  const base = configuredApiUrl || "";
  const response = await fetch(`${base}/api${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
