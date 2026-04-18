const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("ডাটাবেস কানেক্ট হয়েছে!"))
  .catch(err => console.log("এরর:", err));

app.get('/', (req, res) => {
  res.send("আমাদের সিম্পল অ্যাপ লাইভ হওয়ার জন্য তৈরি!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`সার্ভার চলছে ${PORT} পোর্টে`));