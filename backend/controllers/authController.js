const jwt = require("jsonwebtoken");
const axios = require("axios");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/* ================= GOOGLE LOGIN ================= */
exports.googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      console.error('❌ No token provided for Google login');
      return res.status(400).json({ message: "Google token is required" });
    }

    console.log('🔐 Attempting Google login with token...');

    let ticket;
    try {
      ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
    } catch (verifyErr) {
      console.error('❌ Google token verification failed:', verifyErr.message);
      return res.status(401).json({ 
        message: "Invalid Google token",
        details: verifyErr.message
      });
    }

    const { name, email, picture } = ticket.getPayload();
    
    if (!email) {
      console.error('❌ Google token does not contain email');
      return res.status(401).json({ message: "Google account must have an email" });
    }

    console.log('✅ Google token verified for:', email);

    let user = await User.findOne({ email });

    if (!user) {
      console.log('📝 Creating new user from Google login:', email);
      user = await User.create({
        name,
        email,
        avatar: picture,
        provider: "google",
        isApproved: true
      });
      console.log('✅ New Google user created:', user._id);
    } else {
      console.log('✅ Existing Google user logged in:', user._id);
    }

    const jwtToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    console.log('✅ JWT token generated for user:', user._id);
    res.json({ token: jwtToken, user });
  } catch (err) {
    console.error('❌ Google login unexpected error:', err);
    res.status(500).json({ 
      message: "Google login failed",
      details: err.message
    });
  }
};

/* ================= FACEBOOK LOGIN ================= */
exports.facebookLogin = async (req, res) => {
  try {
    const { accessToken, userID } = req.body;

    const url = `https://graph.facebook.com/v18.0/${userID}?fields=id,name,email,picture&access_token=${accessToken}`;

    const { data } = await axios.get(url);

    let user = await User.findOne({ email: data.email });

    if (!user) {
      user = await User.create({
        name: data.name,
        email: data.email,
        avatar: data.picture?.data?.url,
        provider: "facebook",
      });
    }

    const jwtToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token: jwtToken, user });
  } catch (err) {
    res.status(401).json({ message: "Facebook login failed" });
  }
};
