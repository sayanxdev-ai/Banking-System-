require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const mongoRoutes = require("./routes");
const memoryRoutes = require("./memoryRoutes");

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const port = process.env.PORT || 5000;

function start(routes, mode) {
  app.get("/api/health", (_req, res) => res.json({ success: true, mode }));
  app.use("/api", routes);
  app.use("/api", (_req, res) => res.status(404).json({ success: false, message: "API route not found." }));
  app.listen(port, () => console.log(`API running on port ${port} (${mode})`));
}

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 3000 })
    .then(() => start(mongoRoutes, "MongoDB"))
    .catch((error) => {
      console.error(`MongoDB unavailable: ${error.message}`);
      start(memoryRoutes, "in-memory fallback");
    });
} else {
  mongoose.connect("mongodb://127.0.0.1:27017/corporate_banking", { serverSelectionTimeoutMS: 1500 })
    .then(() => start(mongoRoutes, "MongoDB"))
    .catch((error) => {
      console.error(`MongoDB unavailable: ${error.message}`);
      start(memoryRoutes, "in-memory fallback");
    });
}
