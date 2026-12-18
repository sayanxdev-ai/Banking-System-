const express = require("express");
const mongoose = require("mongoose");
const { User, DashboardSnapshot, Account, InternalTransfer, ExternalTransfer, BillPayment,
  Transaction, Statement, Profile, PasswordChange, Beneficiary, Loan, FixedDeposit, SupportTicket } = require("./models");

const router = express.Router();
const ok = (res, data) => res.json({ success: true, ...data });
const fail = (res, message, status = 400) => res.status(status).json({ success: false, message });
const ref = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`;

router.post("/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return fail(res, "All fields are required.");
    if (await User.findOne({ email })) return fail(res, "Email is already registered.");
    const user = await User.create({ name, email, password });
    return ok(res, { user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return fail(res, "Empty fields.");
    const user = await User.findOne({ email });
    if (!user) return fail(res, "Invalid user.");
    if (user.lockedUntil && user.lockedUntil > new Date()) return fail(res, "Locked account.");
    if (user.password !== password) {
      user.failedAttempts = (user.failedAttempts || 0) + 1;
      if (user.failedAttempts >= 3) { user.lockedUntil = new Date(Date.now() + 15 * 60 * 1000); }
      await user.save();
      return fail(res, "Invalid password.");
    }
    user.failedAttempts = 0; user.lockedUntil = undefined; await user.save();
    return ok(res, { user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/auth/logout", (_req, res) => ok(res, { message: "Logged out." }));

router.get("/dashboard/:userId", async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.params.userId });
    const transactions = await Transaction.find({ userId: req.params.userId }).sort({ date: -1 }).limit(5);
    return ok(res, { accounts, transactions, totalBalance: accounts.reduce((sum, a) => sum + a.balance, 0) });
  } catch (error) { return fail(res, error.message, 500); }
});

router.get("/accounts/:userId", async (req, res) => {
  try { return ok(res, { accounts: await Account.find({ userId: req.params.userId }) }); }
  catch (error) { return fail(res, error.message, 500); }
});

router.post("/transfers/internal", async (req, res) => {
  try {
    const { userId, fromAccount, toAccount, amount } = req.body;
    const value = Number(amount);
    if (!fromAccount || !toAccount) return fail(res, "Invalid account number.");
    if (!Number.isFinite(value) || value < 0) return fail(res, value === 0 ? "Zero amount." : "Negative amount.");
    if (value === 0) return fail(res, "Zero amount.");
    if (fromAccount === toAccount) return fail(res, "Same account transfer.");
    const source = await Account.findOne({ accountNumber: fromAccount, userId });
    if (!source) return fail(res, "Invalid account number.");
    if (source.status !== "active") return fail(res, "Inactive beneficiary.");
    if (source.balance < value) return fail(res, "Insufficient funds.");
    if (value > 5000) return fail(res, "Exceeds daily limit.");
    const destination = await Account.findOne({ accountNumber: toAccount });
    if (!destination) return fail(res, "Invalid account number.");
    source.balance -= value; destination.balance += value;
    await Promise.all([source.save(), destination.save()]);
    await InternalTransfer.create({ userId, fromAccount, toAccount, amount: value, status: "success", reference: ref("IT") });
    await Transaction.create({ userId, accountNumber: fromAccount, type: "debit", description: "Internal transfer", amount: value });
    return ok(res, { message: "Success message: Transfer completed.", reference: ref("IT") });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/transfers/external", async (req, res) => {
  try {
    const { userId, account, beneficiaryName, routingNumber, amount } = req.body;
    const value = Number(amount);
    if (!/^\d{9}$/.test(String(routingNumber || ""))) return fail(res, "Invalid external routing.");
    if (!beneficiaryName) return fail(res, "Inactive beneficiary.");
    const source = await Account.findOne({ accountNumber: account, userId });
    if (!source) return fail(res, "Invalid account number.");
    if (!Number.isFinite(value) || value <= 0) return fail(res, "Invalid amount.");
    if (source.balance < value) return fail(res, "Insufficient funds.");
    source.balance -= value; await source.save();
    await ExternalTransfer.create({ userId, account, beneficiaryName, routingNumber, amount: value, status: "submitted", reference: ref("ACH") });
    return ok(res, { message: "ACH transfer submitted.", reference: ref("ACH") });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/bills/pay", async (req, res) => {
  try {
    const { userId, biller, accountNumber, amount, dueDate } = req.body;
    const value = Number(amount);
    if (!["Electric Utility", "Water Utility", "Telecom"].includes(biller)) return fail(res, "Invalid biller.");
    if (!Number.isFinite(value) || value <= 0) return fail(res, "Invalid amount.");
    if (dueDate && new Date(dueDate) < new Date(new Date().toDateString())) return fail(res, "Past due date.");
    if (await BillPayment.findOne({ userId, biller, dueDate, status: "paid" })) return fail(res, "Duplicate payment.");
    const account = await Account.findOne({ accountNumber, userId });
    if (!account) return fail(res, "Invalid account number.");
    if (account.balance < value) return fail(res, "Insufficient funds.");
    account.balance -= value; await account.save();
    await BillPayment.create({ userId, biller, accountNumber, amount: value, dueDate, status: "paid", reference: ref("BILL") });
    return ok(res, { message: "Bill payment completed.", reference: ref("BILL") });
  } catch (error) { return fail(res, error.message, 500); }
});

router.get("/transactions/:userId", async (req, res) => {
  try { return ok(res, { transactions: await Transaction.find({ userId: req.params.userId }).sort({ date: -1 }) }); }
  catch (error) { return fail(res, error.message, 500); }
});

router.post("/statements", async (req, res) => {
  try {
    const statement = await Statement.create(req.body);
    return ok(res, { statement, message: "Statement request created." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.put("/profile/:userId", async (req, res) => {
  try {
    const { name, phone, address, fileName } = req.body;
    if (phone && !/^\+?[0-9-]{7,15}$/.test(phone)) return fail(res, "Invalid phone.");
    if (fileName && !/\.(pdf|jpg|jpeg|png)$/i.test(fileName)) return fail(res, "Upload invalid file.");
    const profile = await Profile.findOneAndUpdate({ userId: req.params.userId }, { name, phone, address, fileName }, { upsert: true, new: true });
    return ok(res, { profile, message: "Profile updated." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/password/change", async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;
    const user = await User.findById(userId);
    if (!user || user.password !== currentPassword) return fail(res, "Current password is invalid.");
    if (!newPassword || newPassword.length < 8) return fail(res, "New password must have at least 8 characters.");
    user.password = newPassword; await user.save();
    await PasswordChange.create({ userId });
    return ok(res, { message: "Password changed." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.get("/beneficiaries/:userId", async (req, res) => {
  try { return ok(res, { beneficiaries: await Beneficiary.find({ userId: req.params.userId }) }); }
  catch (error) { return fail(res, error.message, 500); }
});

router.post("/beneficiaries", async (req, res) => {
  try {
    const { userId, name, accountNumber, bankName, routingNumber } = req.body;
    if (await Beneficiary.findOne({ userId, accountNumber })) return fail(res, "Add duplicate beneficiary.");
    const beneficiary = await Beneficiary.create({ userId, name, accountNumber, bankName, routingNumber });
    return ok(res, { beneficiary });
  } catch (error) { return fail(res, error.message, 500); }
});

router.delete("/beneficiaries/:id", async (req, res) => {
  try {
    const beneficiary = await Beneficiary.findById(req.params.id);
    if (!beneficiary) return fail(res, "Beneficiary not found.", 404);
    if (beneficiary.status === "active") return fail(res, "Delete active beneficiary.");
    await Beneficiary.findByIdAndDelete(req.params.id);
    return ok(res, { message: "Beneficiary deleted." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/loans", async (req, res) => {
  try {
    const { tenureMonths } = req.body;
    if (!Number.isFinite(Number(tenureMonths)) || Number(tenureMonths) < 6 || Number(tenureMonths) > 360) return fail(res, "Invalid tenure.");
    const loan = await Loan.create(req.body);
    return ok(res, { loan, message: "Valid loan application submitted." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/fds", async (req, res) => {
  try {
    const { interestRate } = req.body;
    if (!Number.isFinite(Number(interestRate)) || Number(interestRate) <= 0) return fail(res, "Invalid FD rate.");
    const fd = await FixedDeposit.create(req.body);
    return ok(res, { fd, message: "Valid FD created." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.post("/tickets", async (req, res) => {
  try {
    const { subject, category, description } = req.body;
    if (!subject || !category || !description) return fail(res, "All support fields are required.");
    const ticket = await SupportTicket.create(req.body);
    return ok(res, { ticket, message: "Valid support ticket created." });
  } catch (error) { return fail(res, error.message, 500); }
});

router.get("/seed-status", async (_req, res) => {
  try { return ok(res, { userCount: await User.countDocuments(), accountCount: await Account.countDocuments() }); }
  catch (error) { return fail(res, error.message, 500); }
});

module.exports = router;
