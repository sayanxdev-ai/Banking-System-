const express = require("express");
const router = express.Router();

const users = [{
  id: "seed-user",
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  password: "Password1!",
  phone: "+1-555-0100",
  status: "active"
}];

const accounts = [
  { userId: "seed-user", accountNumber: "1000000001", accountType: "Operating", balance: 25000, status: "active" },
  { userId: "seed-user", accountNumber: "1000000002", accountType: "Reserve", balance: 12000, status: "active" }
];

const beneficiaries = [
  { _id: "ben-1", userId: "seed-user", name: "Northwind Supplies", accountNumber: "2000000001", bankName: "Federal Bank", routingNumber: "021000021", status: "active" },
  { _id: "ben-2", userId: "seed-user", name: "Contoso Services", accountNumber: "2000000002", bankName: "Metro Bank", routingNumber: "026009593", status: "inactive" }
];

let transactions = [
  { _id: "tx-1", userId: "seed-user", accountNumber: "1000000001", type: "credit", description: "Customer payment", amount: 5000, date: new Date().toISOString() },
  { _id: "tx-2", userId: "seed-user", accountNumber: "1000000001", type: "debit", description: "Vendor payment", amount: 1250, date: new Date().toISOString() }
];

const ok = (res, data) => res.json({ success: true, ...data });
const fail = (res, message, status = 400) => res.status(status).json({ success: false, message });
const reference = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`;

router.post("/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return fail(res, "All fields are required.");
  if (users.some((user) => user.email === email)) return fail(res, "Email is already registered.");
  const user = { id: `user-${users.length + 1}`, name, email, password, status: "active" };
  users.push(user);
  return ok(res, { user: { id: user.id, name: user.name, email: user.email } });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return fail(res, "Empty fields.");
  const user = users.find((item) => item.email === email);
  if (!user) return fail(res, "Invalid user.");
  if (user.status === "locked") return fail(res, "Locked account.");
  if (user.password !== password) return fail(res, "Invalid password.");
  return ok(res, { user: { id: user.id, name: user.name, email: user.email } });
});

router.post("/auth/logout", (_req, res) => ok(res, { message: "Logged out." }));

router.get("/dashboard/:userId", (req, res) => {
  const userAccounts = accounts.filter((account) => account.userId === req.params.userId);
  const userTransactions = transactions.filter((item) => item.userId === req.params.userId).slice(0, 5);
  return ok(res, { accounts: userAccounts, transactions: userTransactions, totalBalance: userAccounts.reduce((sum, account) => sum + account.balance, 0) });
});

router.get("/accounts/:userId", (req, res) => ok(res, { accounts: accounts.filter((account) => account.userId === req.params.userId) }));
router.get("/transactions/:userId", (req, res) => ok(res, { transactions: transactions.filter((item) => item.userId === req.params.userId) }));

router.post("/transfers/internal", (req, res) => {
  const { userId, fromAccount, toAccount, amount } = req.body;
  const value = Number(amount);
  if (!fromAccount || !toAccount) return fail(res, "Invalid account number.");
  if (fromAccount === toAccount) return fail(res, "Same account transfer.");
  if (!Number.isFinite(value) || value < 0) return fail(res, value === 0 ? "Zero amount." : "Negative amount.");
  if (value === 0) return fail(res, "Zero amount.");
  if (value > 5000) return fail(res, "Exceeds daily limit.");
  const source = accounts.find((account) => account.accountNumber === fromAccount && account.userId === userId);
  const destination = accounts.find((account) => account.accountNumber === toAccount);
  if (!source || !destination) return fail(res, "Invalid account number.");
  if (source.status !== "active") return fail(res, "Inactive beneficiary.");
  if (source.balance < value) return fail(res, "Insufficient funds.");
  source.balance -= value;
  destination.balance += value;
  transactions.unshift({ _id: `tx-${transactions.length + 1}`, userId, accountNumber: fromAccount, type: "debit", description: "Internal transfer", amount: value, date: new Date().toISOString() });
  return ok(res, { message: "Success message: Transfer completed.", reference: reference("IT") });
});

router.post("/transfers/external", (req, res) => {
  const { userId, account, beneficiaryName, routingNumber, amount } = req.body;
  const value = Number(amount);
  if (!/^\d{9}$/.test(String(routingNumber || ""))) return fail(res, "Invalid external routing.");
  if (!beneficiaryName) return fail(res, "Inactive beneficiary.");
  const source = accounts.find((item) => item.accountNumber === account && item.userId === userId);
  if (!source) return fail(res, "Invalid account number.");
  if (!Number.isFinite(value) || value <= 0) return fail(res, "Invalid amount.");
  if (source.balance < value) return fail(res, "Insufficient funds.");
  source.balance -= value;
  return ok(res, { message: "ACH transfer submitted.", reference: reference("ACH") });
});

router.post("/bills/pay", (req, res) => {
  const { userId, biller, accountNumber, amount, dueDate } = req.body;
  const value = Number(amount);
  if (!["Electric Utility", "Water Utility", "Telecom"].includes(biller)) return fail(res, "Invalid biller.");
  if (!Number.isFinite(value) || value <= 0) return fail(res, "Invalid amount.");
  if (dueDate && new Date(dueDate) < new Date(new Date().toDateString())) return fail(res, "Past due date.");
  const account = accounts.find((item) => item.accountNumber === accountNumber && item.userId === userId);
  if (!account) return fail(res, "Invalid account number.");
  if (account.balance < value) return fail(res, "Insufficient funds.");
  account.balance -= value;
  return ok(res, { message: "Bill payment completed.", reference: reference("BILL") });
});

router.post("/statements", (req, res) => ok(res, { message: "Statement request created.", statement: req.body }));

router.put("/profile/:userId", (req, res) => {
  const { phone, fileName } = req.body;
  if (phone && !/^\+?[0-9-]{7,15}$/.test(phone)) return fail(res, "Invalid phone.");
  if (fileName && !/\.(pdf|jpg|jpeg|png)$/i.test(fileName)) return fail(res, "Upload invalid file.");
  return ok(res, { message: "Profile updated.", profile: req.body });
});

router.post("/password/change", (req, res) => {
  const { userId, currentPassword, newPassword } = req.body;
  const user = users.find((item) => item.id === userId);
  if (!user || user.password !== currentPassword) return fail(res, "Current password is invalid.");
  if (!newPassword || newPassword.length < 8) return fail(res, "New password must have at least 8 characters.");
  user.password = newPassword;
  return ok(res, { message: "Password changed." });
});

router.get("/beneficiaries/:userId", (req, res) => ok(res, { beneficiaries: beneficiaries.filter((item) => item.userId === req.params.userId) }));
router.post("/beneficiaries", (req, res) => {
  if (beneficiaries.some((item) => item.userId === req.body.userId && item.accountNumber === req.body.accountNumber)) return fail(res, "Add duplicate beneficiary.");
  const beneficiary = { _id: `ben-${beneficiaries.length + 1}`, status: "active", ...req.body };
  beneficiaries.push(beneficiary);
  return ok(res, { beneficiary });
});
router.delete("/beneficiaries/:id", (req, res) => {
  const beneficiary = beneficiaries.find((item) => item._id === req.params.id);
  if (!beneficiary) return fail(res, "Beneficiary not found.", 404);
  if (beneficiary.status === "active") return fail(res, "Delete active beneficiary.");
  beneficiaries.splice(beneficiaries.findIndex((item) => item._id === req.params.id), 1);
  return ok(res, { message: "Beneficiary deleted." });
});

router.post("/loans", (req, res) => {
  if (Number(req.body.tenureMonths) < 6 || Number(req.body.tenureMonths) > 360) return fail(res, "Invalid tenure.");
  return ok(res, { message: "Valid loan application submitted.", loan: req.body });
});

router.post("/fds", (req, res) => {
  if (!Number.isFinite(Number(req.body.interestRate)) || Number(req.body.interestRate) <= 0) return fail(res, "Invalid FD rate.");
  return ok(res, { message: "Valid FD created.", fd: req.body });
});

router.post("/tickets", (req, res) => {
  const { subject, category, description } = req.body;
  if (!subject || !category || !description) return fail(res, "All support fields are required.");
  return ok(res, { message: "Valid support ticket created.", ticket: req.body });
});

router.get("/seed-status", (_req, res) => ok(res, { userCount: users.length, accountCount: accounts.length }));

module.exports = router;
