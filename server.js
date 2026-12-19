const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer'); // Added multer for image handling

const app = express();
const PORT = process.env.PORT || 3000;

// Configure where to save uploaded images (creates an 'uploads' folder)
const upload = multer({ dest: 'uploads/' });

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to read JSON data sent from the frontend

// Serve your existing frontend files (HTML, CSS, JS, images) statically
app.use(express.static(path.join(__dirname))); 

// --- API ROUTES ---

// 1. Chat API (For farmchat.html / farmchat.js)
app.post('/api/chat', (req, res) => {
    const userMessage = req.body.message;
    // TODO: Connect this to a chatbot AI or database later
    res.json({ 
        sender: "bot", 
        text: `Echo from backend: I received "${userMessage}"` 
    });
});

// 2. Scheme Recommendations API (For schemerecomendation.html)
app.get('/api/schemes', (req, res) => {
    // TODO: Fetch real data from a database later
    const schemes = [
        { id: 1, title: "PM-Kisan", description: "Income support for farmers." },
        { id: 2, title: "Pradhan Mantri Fasal Bima Yojana", description: "Crop insurance scheme." }
    ];
    res.json(schemes);
});

// 3. Records API (For record.html)
app.post('/api/records', (req, res) => {
    const newRecord = req.body;
    console.log("New record received:", newRecord);
    // TODO: Save this data to MongoDB or MySQL later
    res.json({ success: true, message: "Record saved successfully!" });
});

// 4. Image Upload API (Fixes the 404 error)
app.post('/api/upload', upload.single('cropImage'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No image uploaded" });
    }
    console.log("Image received:", req.file);
    // TODO: Send this image to your AI model for analysis later
    res.json({ success: true, message: "Image uploaded successfully!" });
});

// Fallback: If a user visits the root URL, send them to your main index file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index (1).html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend server is running at http://localhost:${PORT}`);
});