const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'medication-reminder-secret-key-change-in-production';

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Load database
const dbPath = path.join(__dirname, 'db.json');
let db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Helper function to save database
const saveDB = () => {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
};

// Auth routes
app.post('/api/auth/signup', (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        // Check if user already exists
        const existingUser = db.users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        // Create new user
        const newUser = {
            id: db.users.length + 1,
            username,
            email,
            password // In production, this should be hashed
        };
        
        db.users.push(newUser);
        saveDB();
        
        res.status(201).json({
            message: 'User created successfully',
            user: { id: newUser.id, username: newUser.username, email: newUser.email }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/auth/login', (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        const user = db.users.find(u => u.email === email && u.password === password);
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { id: user.id, username: user.username, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            user: { id: user.id, username: user.username, email: user.email },
            token
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Medication routes
app.get('/api/medications', (req, res) => {
    try {
        const userId = parseInt(req.query.userId) || 1;
        const medications = db.medications.filter(m => m.userId === userId);
        res.json(medications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/medications', (req, res) => {
    try {
        const medication = {
            id: db.medications.length + 1,
            userId: 1,
            ...req.body
        };
        
        db.medications.push(medication);
        saveDB();
        
        res.status(201).json(medication);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/medications/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const index = db.medications.findIndex(m => m.id === id);
        
        if (index === -1) {
            return res.status(404).json({ message: 'Medication not found' });
        }
        
        db.medications[index] = { ...db.medications[index], ...req.body };
        saveDB();
        
        res.json(db.medications[index]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/medications/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const index = db.medications.findIndex(m => m.id === id);
        
        if (index === -1) {
            return res.status(404).json({ message: 'Medication not found' });
        }
        
        db.medications.splice(index, 1);
        saveDB();
        
        res.json({ message: 'Medication deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Serve frontend files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Frontend available at: http://localhost:${PORT}`);
    console.log(`API endpoints at: http://localhost:${PORT}/api`);
});
