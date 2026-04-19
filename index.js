const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("ডাটাবেস কানেক্ট হয়েছে!"))
  .catch(err => console.log("এরর:", err));

app.get('/', (req, res) => {
  res.send("আমাদের সিম্পল অ্যাপ লাইভ হওয়ার জন্য তৈরি!");
});

app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "ইউজার তৈরি সফল হয়েছে!" });
  } catch (err) {
    res.status(500).json({ error: "রেজিস্ট্রেশন ব্যর্থ হয়েছে", details: err.message });
  }
});

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "ইউজার পাওয়া যায়নি" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "ভুল পাসওয়ার্ড" });
    const token = jwt.sign({ id: user._id }, 'secret_key', { expiresIn: '1h' });
    res.json({ token, message: "লগইন সফল!" });
  } catch (err) {
    res.status(500).json({ error: "লগইন এরর" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`সার্ভার চলছে ${PORT} পোর্টে`));