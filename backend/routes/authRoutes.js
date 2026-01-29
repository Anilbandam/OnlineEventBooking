const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const twilio = require("twilio");
const User = require("../models/User");
const {
  googleLogin,
  facebookLogin,
} = require("../controllers/authController");

const router = express.Router();

// Initialize Twilio client only if credentials are valid
let twilioClient = null;
if (
  process.env.TWILIO_ACCOUNT_SID && 
  process.env.TWILIO_AUTH_TOKEN && 
  process.env.TWILIO_ACCOUNT_SID.startsWith('AC')
) {
  try {
    twilioClient = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    console.log("✅ Twilio SMS service initialized");
  } catch (err) {
    console.warn("⚠️  Twilio initialization failed:", err.message);
    console.log("📱 OTP will be logged to console only (SMS disabled)");
    twilioClient = null;
  }
} else {
  console.log("📝 Twilio SMS not configured. To enable SMS:\n" +
    "   1. Get credentials from https://www.twilio.com/console\n" +
    "   2. Add to .env: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER\n" +
    "   3. Set SEND_SMS=true in .env\n" +
    "   📱 For now, OTP will be logged to backend console only");
}

// Store OTPs in memory (in production, use Redis or database)
const otpStore = {};

/**
 * Generate random OTP
 */
function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

/**
 * Store OTP with expiration (5 minutes)
 */
function storeOTP(phone, otp) {
  otpStore[phone] = {
    code: otp,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    attempts: 0
  };
}

/**
 * Verify stored OTP
 */
function verifyStoredOTP(phone, otp) {
  if (!otpStore[phone]) {
    return { valid: false, message: 'OTP not found. Please request a new one.' };
  }

  const storedData = otpStore[phone];

  if (Date.now() > storedData.expiresAt) {
    delete otpStore[phone];
    return { valid: false, message: 'OTP expired. Please request a new one.' };
  }

  if (storedData.attempts >= 3) {
    delete otpStore[phone];
    return { valid: false, message: 'Too many attempts. Please request a new OTP.' };
  }

  if (storedData.code !== otp) {
    storedData.attempts++;
    return { valid: false, message: 'Invalid OTP.' };
  }

  delete otpStore[phone];
  return { valid: true };
}


/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, isOrganiser } = req.body;
    
    console.log("📡 Register request received:", { name, email, isOrganiser });

    if (!name || !email || !password) {
      console.error("❌ Missing fields:", { name: !!name, email: !!email, password: !!password });
      return res.status(400).json({ message: "All fields required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      console.error("❌ User already exists:", email);
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      provider: "local",
      isOrganiser: isOrganiser || false,
      isApproved: true // All users auto-approved on signup
    });

    console.log("✅ New user registered:", user._id, email, isOrganiser ? "(organiser)" : "(regular user)");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({ token, user });
  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(500).json({ message: "Signup failed: " + err.message });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("🔐 Login attempt:", email);

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      console.error("❌ User not found:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      console.error("❌ Password mismatch for:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    console.log("✅ Login successful:", user._id, email);

    res.json({ token, user });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Login failed" });
  }
});

/* ================= SEND OTP ================= */
router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || phone.length < 10) {
      return res.status(400).json({ message: "Please provide a valid phone number" });
    }

    // Normalize phone number (remove spaces, dashes, +)
    let normalizedPhone = phone.replace(/[\s\-]/g, '');
    
    // Add country code if not present (default to +1 for US, or +91 for India)
    if (!normalizedPhone.startsWith('+')) {
      // If starts with 91, add +
      if (normalizedPhone.startsWith('91') && normalizedPhone.length === 12) {
        normalizedPhone = '+' + normalizedPhone;
      }
      // If 10 digits, assume US or local
      else if (normalizedPhone.length === 10) {
        normalizedPhone = '+91' + normalizedPhone; // Default to India
      }
      // Otherwise just add +
      else {
        normalizedPhone = '+' + normalizedPhone;
      }
    }

    const otp = generateOTP();
    storeOTP(normalizedPhone, otp);

    console.log(`\n📱 NEW OTP REQUEST:\n   Phone: ${normalizedPhone}\n   OTP Code: ${otp}\n   Valid for: 5 minutes\n`);

    // Try to send via Twilio if configured
    let smsSent = false;
    let smsError = null;

    if (process.env.SEND_SMS === 'true' && process.env.TWILIO_ACCOUNT_SID) {
      try {
        await twilioClient.messages.create({
          body: `Your Eventify OTP is: ${otp}. Valid for 5 minutes. Do not share with anyone.`,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: normalizedPhone
        });
        smsSent = true;
        console.log(`✅ SMS sent successfully to ${normalizedPhone}`);
      } catch (err) {
        smsError = err.message;
        console.error(`⚠️  SMS send failed: ${err.message}`);
        console.log(`📌 OTP still valid for testing: ${otp}`);
      }
    } else {
      console.log(`📌 SMS sending disabled. For production, set SEND_SMS=true and configure Twilio credentials.`);
    }

    res.json({ 
      message: smsSent ? "OTP sent via SMS successfully" : "OTP generated (SMS disabled in development)",
      requestId: `${normalizedPhone}_${Date.now()}`,
      phone: normalizedPhone,
      // For demo/testing: return OTP (remove in production)
      demo_otp: otp,
      smsSent,
      smsError
    });
  } catch (err) {
    console.error("❌ Send OTP error:", err);
    res.status(500).json({ message: "Failed to send OTP: " + err.message });
  }
});

/* ================= VERIFY OTP ================= */
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      console.error("❌ Missing phone or OTP");
      return res.status(400).json({ message: "Phone and OTP are required" });
    }

    // Normalize phone number (same way as send-otp)
    let normalizedPhone = phone.replace(/[\s\-]/g, '');
    
    if (!normalizedPhone.startsWith('+')) {
      if (normalizedPhone.startsWith('91') && normalizedPhone.length === 12) {
        normalizedPhone = '+' + normalizedPhone;
      } else if (normalizedPhone.length === 10) {
        normalizedPhone = '+91' + normalizedPhone;
      } else {
        normalizedPhone = '+' + normalizedPhone;
      }
    }

    console.log("🔐 OTP verification attempt:", { phone: normalizedPhone, otp });

    const verification = verifyStoredOTP(normalizedPhone, otp.toString().trim());
    
    console.log("✔️ Verification result:", verification);
    
    if (!verification.valid) {
      console.error("❌ OTP verification failed:", verification.message);
      return res.status(400).json({ message: verification.message });
    }

    // Find or create user with phone number
    let user = await User.findOne({ phone: normalizedPhone });

    if (!user) {
      // Create new user if doesn't exist
      user = await User.create({
        name: `User_${normalizedPhone.slice(-4)}`,
        phone: normalizedPhone,
        email: `phone_${normalizedPhone.replace(/\+/g, '')}_${Date.now()}@eventify.local`,
        provider: "otp",
        isOrganiser: false,
        isApproved: true
      });
      console.log("✅ New user created via OTP:", user._id, normalizedPhone);
    } else {
      console.log("✅ User logged in via OTP:", user._id, normalizedPhone);
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ 
      token, 
      user,
      message: "OTP verified successfully"
    });
  } catch (err) {
    console.error("❌ Verify OTP error:", err);
    res.status(500).json({ message: "OTP verification failed: " + err.message });
  }
});

/* ================= RESEND OTP ================= */
router.post("/resend-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || phone.length < 10) {
      return res.status(400).json({ message: "Please provide a valid phone number" });
    }

    // Normalize phone number (same way as send-otp)
    let normalizedPhone = phone.replace(/[\s\-]/g, '');
    
    if (!normalizedPhone.startsWith('+')) {
      if (normalizedPhone.startsWith('91') && normalizedPhone.length === 12) {
        normalizedPhone = '+' + normalizedPhone;
      } else if (normalizedPhone.length === 10) {
        normalizedPhone = '+91' + normalizedPhone;
      } else {
        normalizedPhone = '+' + normalizedPhone;
      }
    }

    // Check if OTP already exists
    if (otpStore[normalizedPhone] && Date.now() < otpStore[normalizedPhone].expiresAt) {
      // Can resend after 30 seconds
      const timePassed = Date.now() - (otpStore[normalizedPhone].expiresAt - 5 * 60 * 1000);
      if (timePassed < 30000) {
        return res.status(429).json({ 
          message: "Please wait before requesting a new OTP",
          retryAfter: Math.ceil((30000 - timePassed) / 1000)
        });
      }
    }

    const otp = generateOTP();
    storeOTP(normalizedPhone, otp);

    console.log(`\n📱 OTP RESENT:\n   Phone: ${normalizedPhone}\n   OTP Code: ${otp}\n   Valid for: 5 minutes\n`);

    // Try to send via Twilio if configured
    let smsSent = false;
    let smsError = null;

    if (process.env.SEND_SMS === 'true' && process.env.TWILIO_ACCOUNT_SID) {
      try {
        await twilioClient.messages.create({
          body: `Your Eventify OTP is: ${otp}. Valid for 5 minutes. Do not share with anyone.`,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: normalizedPhone
        });
        smsSent = true;
        console.log(`✅ SMS resent successfully to ${normalizedPhone}`);
      } catch (err) {
        smsError = err.message;
        console.error(`⚠️  SMS resend failed: ${err.message}`);
        console.log(`📌 OTP still valid for testing: ${otp}`);
      }
    }

    res.json({ 
      message: smsSent ? "OTP resent via SMS successfully" : "OTP regenerated (SMS disabled in development)",
      requestId: `${normalizedPhone}_${Date.now()}`,
      phone: normalizedPhone,
      demo_otp: otp,
      smsSent,
      smsError
    });
  } catch (err) {
    console.error("❌ Resend OTP error:", err);
    res.status(500).json({ message: "Failed to resend OTP: " + err.message });
  }
});

/* ================= OAUTH ================= */
router.post("/google", googleLogin);
router.post("/facebook", facebookLogin);

module.exports = router;
