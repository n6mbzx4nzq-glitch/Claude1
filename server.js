require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Search API configuration
const SEARCH_API_BASE_URL = 'https://www.searchapi.io/api/v1/search';
const SEARCH_API_KEY = process.env.SEARCHAPI_API_KEY;

// Search endpoint
app.get('/api/search', async (req, res) => {
    const { q, engine = 'google', page = 1 } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Search query (q) is required' });
    }

    if (!SEARCH_API_KEY) {
        return res.status(500).json({
            error: 'SearchAPI key not configured. Please set SEARCHAPI_API_KEY in your .env file'
        });
    }

    try {
        const params = new URLSearchParams({
            api_key: SEARCH_API_KEY,
            engine: engine,
            q: q,
            page: page.toString()
        });

        const response = await fetch(`${SEARCH_API_BASE_URL}?${params}`);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('SearchAPI error:', errorText);
            return res.status(response.status).json({
                error: 'Search API request failed',
                details: errorText
            });
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Failed to perform search', details: error.message });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        apiKeyConfigured: !!SEARCH_API_KEY
    });
});

// Serve the frontend - catch all routes to serve index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Search API App running at http://localhost:${PORT}`);
    if (!SEARCH_API_KEY) {
        console.warn('Warning: SEARCHAPI_API_KEY not set. Please add it to your .env file.');
    }
});
