const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
const { ethers } = require('ethers');
require('dotenv').config();

// Initialize OpenAI client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
// Initialize Ethers.js provider
// const provider = new ethers.providers.JsonRpcProvider(process.env.ETHEREUM_RPC_URL);

const app = express()
app.use(cors());
app.use(express.json());

// Endpoint to receive user input
app.post('/input', (req, res) => {
    const userInput = req.body;
    
    console.log('Received input:', userInput);
    res.json({ success: true, message: 'Input received', data: userInput });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port: http://localhost:${PORT}`);
});