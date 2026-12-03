// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");
// const authRoutes = require("./routes/authRoutes.js");
// const createRoutes = require("./routes/creatorRoutes.js");
// const postRoutes = require("./routes/postRoutes.js");
// const errorMiddleware = require("./middleware/errorMiddleware.js");
// const membershipRoutes = require("./routes/membershipRoutes.js");
// const uploadRoutes = require("./routes/uploadRoutes");
// const app = express();

// const connectDB = require("./config/db.js");
// const dns = require("dns");
// dns.setServers(["1.1.1.1", "8.8.8.8"]);
// const PORT = process.env.PORT || 5000;

// // Connect MongoDB
// connectDB();

// // Middleware
// app.use(express.json());
// app.use(cors());

// // Route
// app.use("/api/auth", authRoutes);
// app.use("/api/creators", createRoutes);
// app.use("/api/post", postRoutes);
// app.use("/api/membership", membershipRoutes);
// app.use("/api/upload", uploadRoutes);

// // middleware
// app.use(errorMiddleware);

// // Start Server
// app.listen(PORT, () => {
//   console.log(`Server is running on Port ${PORT}`);
// });

require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Existing Routes
const authRoutes = require("./routes/authRoutes.js");
const createRoutes = require("./routes/creatorRoutes.js");
const postRoutes = require("./routes/postRoutes.js");
const membershipRoutes = require("./routes/membershipRoutes.js");
const uploadRoutes = require("./routes/uploadRoutes");

// New Payment Route
const paymentRoutes = require("./routes/paymentRoutes.js");

// Error Middleware
const errorMiddleware = require("./middleware/errorMiddleware.js");

// Database Configuration
const connectDB = require("./config/db.js");

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Existing API Routes
app.use("/api/auth", authRoutes);
app.use("/api/creators", createRoutes);
app.use("/api/post", postRoutes);
app.use("/api/membership", membershipRoutes);
app.use("/api/upload", uploadRoutes);

// Razorpay Payment API Routes
app.use("/api/payment", paymentRoutes);

// Error Handling Middleware
app.use(errorMiddleware);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
