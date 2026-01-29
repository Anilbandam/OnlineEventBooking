const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {
  try {
    console.log("📝 Creating booking...");
    console.log("  User ID:", req.user.id);
    console.log("  Event ID:", req.body.eventId);
    console.log("  Tickets:", req.body.tickets);
    console.log("  Total Price:", req.body.totalPrice);
    
    const eventId = req.body.eventId;
    const bookingData = {
      user: req.user.id,
      tickets: req.body.tickets || 1,
      totalPrice: req.body.totalPrice || 0,
      bookingStatus: "confirmed"
    };
    
    // Store event details from the request
    if (req.body.eventDetails) {
      bookingData.eventDetails = {
        title: req.body.eventDetails.title,
        date: req.body.eventDetails.date,
        price: req.body.eventDetails.price,
        location: req.body.eventDetails.location,
        category: req.body.eventDetails.category,
        image: req.body.eventDetails.image
      };
      console.log("✅ Event details stored:", bookingData.eventDetails);
    }
    
    // Try to use event as ObjectId if it looks like one, otherwise store as eventId
    const eventIdStr = String(eventId); // Convert to string first
    if (eventIdStr && eventIdStr.match(/^[0-9a-fA-F]{24}$/)) {
      bookingData.event = eventId;
    } else {
      bookingData.eventId = eventIdStr;
    }
    
    const booking = await Booking.create(bookingData);
    
    console.log("✅ Booking created:", booking._id);
    res.json(booking);
  } catch (err) {
    console.error("❌ Error creating booking:", err.message);
    res.status(500).json({ message: "Error creating booking", error: err.message });
  }
});

router.get("/", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate("event");
  res.json(bookings);
});

// GET all bookings (for admin dashboard) - no auth required for now, can be protected later
router.get("/admin/all", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title price date location");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

module.exports = router;
