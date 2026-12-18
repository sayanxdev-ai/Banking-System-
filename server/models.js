const mongoose = require("mongoose");
const { Schema } = mongoose;

const User = mongoose.models.User || mongoose.model("User", new Schema({
  name: { type: String, required: true }, email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, phone: String, status: { type: String, default: "active" },
  failedAttempts: { type: Number, default: 0 }, lockedUntil: Date
}, { timestamps: true }));

const DashboardSnapshot = mongoose.models.DashboardSnapshot || mongoose.model("DashboardSnapshot", new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User" }, totalBalance: Number, pendingTransactions: Number
}, { timestamps: true }));

const Account = mongoose.models.Account || mongoose.model("Account", new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User" }, accountNumber: { type: String, unique: true },
  accountType: String, balance: { type: Number, default: 0 }, status: { type: String, default: "active" }
}, { timestamps: true }));

const InternalTransfer = mongoose.models.InternalTransfer || mongoose.model("InternalTransfer", new Schema({
  userId: Schema.Types.ObjectId, fromAccount: String, toAccount: String, amount: Number,
  status: String, reference: String
}, { timestamps: true }));

const ExternalTransfer = mongoose.models.ExternalTransfer || mongoose.model("ExternalTransfer", new Schema({
  userId: Schema.Types.ObjectId, account: String, beneficiaryName: String, routingNumber: String,
  amount: Number, status: String, reference: String
}, { timestamps: true }));

const BillPayment = mongoose.models.BillPayment || mongoose.model("BillPayment", new Schema({
  userId: Schema.Types.ObjectId, biller: String, accountNumber: String, amount: Number,
  dueDate: Date, status: String, reference: String
}, { timestamps: true }));

const Transaction = mongoose.models.Transaction || mongoose.model("Transaction", new Schema({
  userId: Schema.Types.ObjectId, accountNumber: String, type: String, description: String,
  amount: Number, status: { type: String, default: "completed" }, date: { type: Date, default: Date.now }
}));

const Statement = mongoose.models.Statement || mongoose.model("Statement", new Schema({
  userId: Schema.Types.ObjectId, accountNumber: String, period: String, format: String
}, { timestamps: true }));

const Profile = mongoose.models.Profile || mongoose.model("Profile", new Schema({
  userId: Schema.Types.ObjectId, name: String, phone: String, address: String, fileName: String
}, { timestamps: true }));

const PasswordChange = mongoose.models.PasswordChange || mongoose.model("PasswordChange", new Schema({
  userId: Schema.Types.ObjectId, changedAt: { type: Date, default: Date.now }
}));

const Beneficiary = mongoose.models.Beneficiary || mongoose.model("Beneficiary", new Schema({
  userId: Schema.Types.ObjectId, name: String, accountNumber: String, bankName: String,
  routingNumber: String, status: { type: String, default: "active" }
}, { timestamps: true }));

const Loan = mongoose.models.Loan || mongoose.model("Loan", new Schema({
  userId: Schema.Types.ObjectId, loanType: String, amount: Number, tenureMonths: Number,
  status: { type: String, default: "submitted" }
}, { timestamps: true }));

const FixedDeposit = mongoose.models.FixedDeposit || mongoose.model("FixedDeposit", new Schema({
  userId: Schema.Types.ObjectId, accountNumber: String, amount: Number, tenureMonths: Number,
  interestRate: Number, status: { type: String, default: "active" }
}, { timestamps: true }));

const SupportTicket = mongoose.models.SupportTicket || mongoose.model("SupportTicket", new Schema({
  userId: Schema.Types.ObjectId, subject: String, category: String, description: String,
  status: { type: String, default: "open" }
}, { timestamps: true }));

module.exports = { User, DashboardSnapshot, Account, InternalTransfer, ExternalTransfer, BillPayment,
  Transaction, Statement, Profile, PasswordChange, Beneficiary, Loan, FixedDeposit, SupportTicket };
