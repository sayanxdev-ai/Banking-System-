require("dotenv").config();
const mongoose = require("mongoose");
const models = require("./models");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/corporate_banking");
  await Promise.all(Object.values(models).map((model) => model.deleteMany({})));

  const user = await models.User.create({
    name: "Alex Morgan", email: "alex.morgan@example.com", password: "Password1!", phone: "+1-555-0100"
  });
  await models.Account.create([
    { userId: user._id, accountNumber: "1000000001", accountType: "Operating", balance: 25000, status: "active" },
    { userId: user._id, accountNumber: "1000000002", accountType: "Reserve", balance: 12000, status: "active" }
  ]);
  await models.DashboardSnapshot.create({ userId: user._id, totalBalance: 37000, pendingTransactions: 2 });
  await models.Transaction.create([
    { userId: user._id, accountNumber: "1000000001", type: "credit", description: "Customer payment", amount: 5000 },
    { userId: user._id, accountNumber: "1000000001", type: "debit", description: "Vendor payment", amount: 1250 }
  ]);
  await models.Profile.create({ userId: user._id, name: user.name, phone: user.phone, address: "100 Government Plaza" });
  await models.InternalTransfer.create({ userId: user._id, fromAccount: "1000000001", toAccount: "1000000002", amount: 500, status: "success", reference: "IT-SEED" });
  await models.ExternalTransfer.create({ userId: user._id, account: "1000000001", beneficiaryName: "Northwind Supplies", routingNumber: "021000021", amount: 750, status: "submitted", reference: "ACH-SEED" });
  await models.BillPayment.create({ userId: user._id, biller: "Electric Utility", accountNumber: "1000000001", amount: 175, dueDate: new Date(Date.now() + 14 * 86400000), status: "paid", reference: "BILL-SEED" });
  await models.PasswordChange.create({ userId: user._id });
  await models.Beneficiary.create([
    { userId: user._id, name: "Northwind Supplies", accountNumber: "2000000001", bankName: "Federal Bank", routingNumber: "021000021" },
    { userId: user._id, name: "Contoso Services", accountNumber: "2000000002", bankName: "Metro Bank", routingNumber: "026009593", status: "inactive" }
  ]);
  await models.Loan.create({ userId: user._id, loanType: "Term Loan", amount: 100000, tenureMonths: 60 });
  await models.FixedDeposit.create({ userId: user._id, accountNumber: "1000000001", amount: 15000, tenureMonths: 12, interestRate: 4.25 });
  await models.SupportTicket.create({ userId: user._id, subject: "Statement format", category: "Statements", description: "Need a PDF statement for last quarter." });
  await models.Statement.create({ userId: user._id, accountNumber: "1000000001", period: "Last 30 days", format: "PDF" });
  console.log("Database seeded.");
  await mongoose.disconnect();
}

seed().catch((error) => { console.error(error); process.exit(1); });
