const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Department = require('../models/Department');
const router = express.Router();

// Generate JWT Token
const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_make_it_long_and_secure_12345';
  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, additionalData } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = new User({ name, email, password, role });
    await user.save();

    // Create role-specific profile
    const defaultDept = await Department.findOne();
    if (role === 'student') {
      const student = new Student({
        user: user._id,
        studentId: additionalData?.studentId,
        department: additionalData?.department || (defaultDept && defaultDept._id),
        semester: additionalData?.semester || 1,
        batch: additionalData?.batch || String(new Date().getFullYear())
      });
      await student.save();
    } else if (role === 'faculty') {
      const faculty = new Faculty({
        user: user._id,
        employeeId: additionalData?.employeeId || `FAC${Date.now()}`,
        department: additionalData?.department || (defaultDept && defaultDept._id),
        designation: additionalData?.designation || 'Assistant Professor',
        qualification: additionalData?.qualification || 'Masters'
      });
      await faculty.save();
    } else if (role === 'admin') {
      // Admin users don't need additional profile data
      // They are managed directly through the User model
      console.log(`Admin user created: ${user.email}`);
    }

    const token = generateToken(user._id);
    
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id);
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        preferences: user.preferences
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const secret = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_make_it_long_and_secure_12345';
    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

module.exports = router;