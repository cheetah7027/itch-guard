const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const cron = require('node-cron');
const { scrapeProblems } = require('./scraper');

const app = express();
const PORT = process.env.PORT || 5001;
const DATA_FILE = path.join(__dirname, 'data', 'problems.json');

app.use(cors());
app.use(express.json());

// Endpoint to fetch problems
app.get('/api/problems', (req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      res.json(JSON.parse(data));
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error('Error reading problems data:', error);
    res.status(500).json({ error: 'Failed to retrieve problems' });
  }
});

// Run scraper periodically (every 6 hours)
cron.schedule('0 */6 * * *', () => {
  console.log('Running scheduled problem scraping...');
  scrapeProblems();
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  
  // Optionally, perform an initial scrape if file doesn't exist
  if (!fs.existsSync(DATA_FILE)) {
    console.log('No data found. Running initial scrape...');
    await scrapeProblems();
  }
});
