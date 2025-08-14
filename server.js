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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});