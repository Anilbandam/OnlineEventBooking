const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const User = require("./models/User");
const Event = require("./models/Event");
const Booking = require("./models/Booking");

const app = express();

/* ===================== MIDDLEWARE ===================== */
// Build CORS origin list from environment variables
const corsOrigins = [
  "http://localhost:5173", 
  "http://localhost:5174", 
  "http://localhost:5175", 
  "http://localhost:3000",
];

// Add comma-separated FRONTEND_URLS from env if provided
if (process.env.FRONTEND_URLS) {
  const envUrls = process.env.FRONTEND_URLS
    .split(',')
    .map(url => url.trim())
    .filter(url => url);
  corsOrigins.push(...envUrls);
}

// Add single FRONTEND_URL if provided (legacy support)
if (process.env.FRONTEND_URL && !corsOrigins.includes(process.env.FRONTEND_URL)) {
  corsOrigins.push(process.env.FRONTEND_URL);
}

console.log("✅ CORS Origins allowed:", corsOrigins);

app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  })
);

app.use(express.json()); // 🔥 REQUIRED for req.body

/* ===================== DATABASE ===================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ===================== ROUTES ===================== */
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

/* ===================== DEBUG ENDPOINTS ===================== */
app.get("/debug/db-stats", async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const eventCount = await Event.countDocuments();
    const bookingCount = await Booking.countDocuments();
    
    console.log(`📊 Database Stats - Users: ${userCount}, Events: ${eventCount}, Bookings: ${bookingCount}`);
    
    res.json({
      users: userCount,
      events: eventCount,
      bookings: bookingCount,
      timestamp: new Date()
    });
  } catch (err) {
    console.error("❌ Debug error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/debug/all-users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    console.log(`📊 Users in DB: ${users.length}`);
    res.json(users);
  } catch (err) {
    console.error("❌ Debug error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/debug/all-events", async (req, res) => {
  try {
    const events = await Event.find().populate("createdBy", "name email");
    console.log(`📊 Events in DB: ${events.length}`);
    res.json(events);
  } catch (err) {
    console.error("❌ Debug error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/debug/all-bookings", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title price");
    console.log(`📊 Bookings in DB: ${bookings.length}`);
    res.json(bookings);
  } catch (err) {
    console.error("❌ Debug error:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ===================== TEST ROUTE ===================== */
app.get("/", (req, res) => {
  res.send("Event Booking API is running 🚀");
});

/* ===================== SERVER ===================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
