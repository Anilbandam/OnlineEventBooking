const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const User = require("../models/User");
const Booking = require("../models/Booking");

// GET all bookings (for admin dashboard)
router.get("/bookings", async (req, res) => {
  try {
    console.log("📡 Admin fetching bookings...");
    const bookings = await Booking.find()
      .populate("user", "name email avatar")
      .populate("event", "title price date location")
      .sort({ createdAt: -1 });
    console.log("✅ Bookings found:", bookings.length);
    res.json(bookings);
  } catch (err) {
    console.error("❌ Error fetching bookings:", err);
    res.status(500).json({ message: "Error fetching bookings", error: err.message });
  }
});

// GET all events with status
router.get("/events", async (req, res) => {
  try {
    console.log("📡 Admin fetching events...");
    const events = await Event.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    console.log("✅ Events found:", events.length);
    res.json(events);
  } catch (err) {
    console.error("❌ Error fetching events:", err);
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
});

// GET all users (organisers)
router.get("/users", async (req, res) => {
  try {
    console.log("📡 Admin fetching users...");
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });
    console.log("✅ Users found:", users.length);
    res.json(users);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

// APPROVE event
router.put("/events/:eventId/approve", async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.eventId,
      { status: "approved" },
      { new: true }
    ).populate("createdBy", "name email");
    res.json({ message: "Event approved successfully", event });
  } catch (err) {
    res.status(500).json({ message: "Error approving event", error: err.message });
  }
});

// REJECT event
router.put("/events/:eventId/reject", async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.eventId,
      { status: "rejected" },
      { new: true }
    ).populate("createdBy", "name email");
    res.json({ message: "Event rejected successfully", event });
  } catch (err) {
    res.status(500).json({ message: "Error rejecting event", error: err.message });
  }
});

// APPROVE organiser
router.put("/users/:userId/approve-organiser", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { organiserStatus: "approved", isOrganiser: true },
      { new: true }
    ).select("-password");
    res.json({ message: "Organiser approved successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Error approving organiser", error: err.message });
  }
});

// REJECT organiser
router.put("/users/:userId/reject-organiser", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { organiserStatus: "rejected", isOrganiser: false },
      { new: true }
    ).select("-password");
    res.json({ message: "Organiser rejected successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Error rejecting organiser", error: err.message });
  }
});

// APPROVE user signup
router.put("/users/:userId/approve", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isApproved: true },
      { new: true }
    ).select("-password");
    console.log("✅ User approved:", user._id, user.email);
    res.json({ message: "User approved successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Error approving user", error: err.message });
  }
});

// REJECT user signup
router.put("/users/:userId/reject-user", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.userId);
    console.log("✅ User rejected and deleted:", req.params.userId);
    res.json({ message: "User rejected successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error rejecting user", error: err.message });
  }
});

module.exports = router;
