
// This is a reference for your backend/server.js
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = 'your_super_secret_key_12345'; // Use env variable in production

// Mock DB
const users = [];

app.post('/api/register', async (req, res) => {
    const { email, password, role, profileData } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = { 
        id: Date.now().toString(), 
        email, 
        password: hashedPassword, 
        role,
        profile: profileData 
    };
    users.push(newUser);

    const token = jwt.sign(
        { id: newUser.id, role: newUser.role }, 
        JWT_SECRET, 
        { expiresIn: '24h' }
    );

    res.json({ token, user: { id: newUser.id, email: newUser.email, role: newUser.role } });
});

app.post('/api/login', async (req, res) => {
    const { email, password, role } = req.body;
    const user = users.find(u => u.email === email && u.role === role);
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
        { id: user.id, role: user.role }, 
        JWT_SECRET, 
        { expiresIn: '24h' }
    );

    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

app.listen(5000, () => console.log('Backend running on port 5000'));
