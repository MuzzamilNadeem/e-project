const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory database array for simplicity
const usersDB = [];

// 1. REGISTER ENDPOINT
app.post('/api/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  const existingUser = usersDB.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists with this email.' });
  }

  // Encrypt password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: hashedPassword, // Stored encrypted
    role, // Organizer, Exhibitor, or Attendee
  };

  usersDB.push(newUser);
  return res.status(201).json({ message: 'Registration successful!' });
});

// 2. LOGIN ENDPOINT
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  const user = usersDB.find((u) => u.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials.' });
  }

  // Verify encrypted password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials.' });
  }

  return res.status(200).json({
    message: 'Login successful!',
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

// 3. FORGOT / RESET PASSWORD ENDPOINT
app.post('/api/forgot-password', (req, res) => {
  const { email } = req.body;

  const user = usersDB.find((u) => u.email === email);
  if (!user) {
    return res.status(404).json({ message: 'No user found with that email.' });
  }

  return res.status(200).json({
    message: `Password reset link has been sent to ${email}.`,
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));