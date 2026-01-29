const express = require("express");
const Event = require("../models/Event");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* ✅ GET ALL EVENTS (PUBLIC) */
router.get("/", async (req, res) => {
  try {
    console.log("📡 Fetching all events...");
    const events = await Event.find().populate("createdBy", "name email").sort({ _id: -1 });
    console.log("✅ Events found:", events.length);
    res.json(events);
  } catch (err) {
    console.error("❌ Error fetching events:", err);
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
});

/* 🔐 GET ORGANISER'S EVENTS */
router.get("/organiser/my-events", auth, async (req, res) => {
  try {
    console.log("📡 Fetching organiser's events for user:", req.user.id);
    const events = await Event.find({ createdBy: req.user.id }).populate("createdBy", "name email").sort({ _id: -1 });
    console.log("✅ Organiser events found:", events.length);
    res.json(events);
  } catch (err) {
    console.error("❌ Error fetching organiser events:", err);
    res.status(500).json({ message: "Error fetching events", error: err.message });
  }
});

/* ✅ GET SINGLE EVENT */
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("createdBy", "name email");
    if (!event) return res.status(404).json({ msg: "Event not found" });
    res.json(event);
  } catch (err) {
    console.error("❌ Error fetching event:", err);
    res.status(500).json({ message: "Error fetching event", error: err.message });
  }
});

/* 🔐 ADD EVENT (AUTHENTICATED USERS) */
router.post("/", auth, async (req, res) => {
  try {
    console.log("📝 Creating new event...");
    console.log("User ID:", req.user.id);
    console.log("Event data:", req.body);
    
    const event = await Event.create({
      title: req.body.title,
      date: req.body.date,
      location: req.body.location,
      price: req.body.price,
      image: req.body.image,
      description: req.body.description,
      createdBy: req.user.id,
      status: "pending"
    });

    console.log("✅ Event created successfully:", event._id);
    
    // Populate createdBy before returning
    const populatedEvent = await event.populate("createdBy", "name email");
    res.status(201).json(populatedEvent);
  } catch (err) {
    console.error("❌ Error creating event:", err);
    res.status(500).json({ message: "Error creating event", error: err.message });
  }
});

module.exports = router;
