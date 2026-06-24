// ============================================================
// BACKEND - ALL CODE IN ONE FILE
// Save as: backend-all.js
// ============================================================

// ---------- package.json ----------
/*
{
  "name": "pixzie-backend",
  "version": "1.0.0",
  "description": "Pixzie API Server",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.2.2",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "socket.io": "^4.6.0",
    "express-rate-limit": "^6.7.0",
    "helmet": "^7.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
*/

// ---------- .env ----------
/*
PORT=5000
MONGODB_URI=mongodb+srv://Ant-Star-team:6m9WbH8NouJU2W2ui@cluster0.xd6o5q3.mongodb.net/pixzie?appName=Cluster0
JWT_SECRET=your_super_secret_key_here
FRONTEND_URL=http://localhost:3000
*/

// ---------- src/server.js ----------
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api', limiter);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/pet', require('./routes/pet'));
app.use('/api/invite', require('./routes/invite'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Pixzie API running 🚀' });
});

io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);
  socket.on('join-chat', (roomId) => {
    socket.join(roomId);
  });
  socket.on('send-message', (data) => {
    io.to(data.roomId).emit('new-message', data);
  });
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected');
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Pixzie backend running on port ${PORT}`);
});

// ---------- src/models/User.js ----------
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 20 },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  displayName: { type: String, default: '' },
  bio: { type: String, default: 'Hello, I\'m on Pixzie! ✨', maxlength: 150 },
  avatar: { type: String, default: 'default-avatar.png' },
  mood: { type: String, enum: ['Happy', 'Sad', 'Focused', 'Relaxed', 'Excited', 'Motivated'], default: 'Happy' },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  lastActive: { type: Date, default: Date.now },
  achievements: [{ type: String }],
  theme: { type: String, default: 'glass' },
  emojiStyle: { type: String, default: 'gradient' },
  language: { type: String, default: 'en' },
  isPremium: { type: Boolean, default: false },
  premiumSet: { type: String, enum: ['blackWhite', 'redBlack', 'redWhite', 'blueWhite', 'goldBlack', 'purplePink'], default: null },
  premiumExpiry: { type: Date, default: null },
  invitesCount: { type: Number, default: 0 },
  coins: { type: Number, default: 100 },
  settings: {
    notifications: { type: Boolean, default: true },
    sound: { type: Boolean, default: true },
    haptics: { type: Boolean, default: true },
    animations: { type: Boolean, default: true },
    privacy: { type: Boolean, default: true },
    offlineMode: { type: Boolean, default: false }
  },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

// ---------- src/models/Pet.js ----------
const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: { type: String, default: 'Buddy' },
  type: { type: String, enum: ['Dog', 'Cat', 'Panda', 'Fox', 'Robot', 'Dragon'], default: 'Dog' },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  stage: { type: String, enum: ['Baby', 'Teen', 'Adult'], default: 'Baby' },
  mood: { type: String, enum: ['Happy', 'Sad', 'Focused', 'Relaxed', 'Excited', 'Motivated'], default: 'Happy' },
  hunger: { type: Number, default: 100, min: 0, max: 100 },
  happiness: { type: Number, default: 100, min: 0, max: 100 },
  accessories: [{ type: String }],
  hats: [{ type: String }],
  glasses: [{ type: String }],
  effects: [{ type: String }],
  badges: [{ type: String }],
  lastFed: { type: Date, default: Date.now },
  lastPlayed: { type: Date, default: Date.now },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Pet', PetSchema);

// ---------- src/routes/auth.js ----------
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Pet = require('../models/Pet');

router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const pet = new Pet({ name: 'Buddy', type: 'Dog', owner: null });
    await pet.save();

    const user = new User({ username, email, password: hashedPassword, pet: pet._id });
    await user.save();

    pet.owner = user._id;
    await pet.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: user._id, username, email, displayName: user.displayName, mood: user.mood, level: user.level, xp: user.xp, streak: user.streak, pet: user.pet, coins: user.coins }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: user._id, username: user.username, email: user.email, displayName: user.displayName, mood: user.mood, level: user.level, xp: user.xp, streak: user.streak, pet: user.pet, coins: user.coins }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

// ---------- src/routes/user.js ----------
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('pet');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/update', auth, async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findById(req.user.id);
    Object.keys(updates).forEach(key => {
      if (key !== 'password' && key !== '_id') user[key] = updates[key];
    });
    await user.save();
    const updatedUser = await User.findById(req.user.id).select('-password').populate('pet');
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

// ---------- src/routes/pet.js ----------
const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/feed/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });

    pet.hunger = Math.min(100, pet.hunger + 20);
    pet.happiness = Math.min(100, pet.happiness + 5);
    pet.xp += 10;

    const xpNeeded = pet.level * 100;
    if (pet.xp >= xpNeeded) {
      pet.level += 1;
      pet.xp = pet.xp - xpNeeded;
      if (pet.level >= 10) pet.stage = 'Adult';
      else if (pet.level >= 5) pet.stage = 'Teen';
      if (pet.level === 5) pet.badges.push('🌟 Teen Evolution');
      if (pet.level === 10) pet.badges.push('👑 Final Form');
    }

    pet.lastFed = new Date();
    await pet.save();

    const user = await User.findById(req.user.id);
    user.xp += 10;
    if (user.xp >= user.level * 100) {
      user.level += 1;
      user.xp = 0;
    }
    await user.save();

    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/play/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });

    pet.happiness = Math.min(100, pet.happiness + 15);
    pet.xp += 15;
    pet.mood = 'Happy';
    if (pet.happiness >= 80) pet.mood = 'Excited';
    pet.lastPlayed = new Date();
    await pet.save();

    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/pet/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });

    pet.happiness = Math.min(100, pet.happiness + 10);
    pet.mood = 'Relaxed';
    await pet.save();

    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/mood/:id', auth, async (req, res) => {
  try {
    const { mood } = req.body;
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ message: 'Pet not found' });

    pet.mood = mood;
    await pet.save();
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

// ---------- src/routes/invite.js ----------
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/status', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      invitesCount: user.invitesCount,
      isPremium: user.isPremium,
      premiumSet: user.premiumSet,
      premiumExpiry: user.premiumExpiry,
      invitesNeeded: Math.max(0, 3 - user.invitesCount)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

// ---------- src/middleware/auth.js ----------
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};