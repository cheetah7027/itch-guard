const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const TARGET_URL = process.env.TARGET_URL || 'https://razorpay.com/problems';
const DATA_FILE = path.join(__dirname, 'data', 'problems.json');

async function scrapeProblems() {
  console.log(`Starting scrape of ${TARGET_URL}...`);
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    
    // Fake user agent to avoid basic blocks
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36');
    
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });
    
    // Scroll down to trigger Framer lazy loading
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 500;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 300);
      });
    });
    
    // Add additional wait just in case for final elements
    await new Promise(r => setTimeout(r, 2000));
    
    const elements = await page.evaluate(() => {
      const pElements = Array.from(document.querySelectorAll('p.framer-text'));
      const results = [];
      const seen = new Set();
      
      pElements.forEach(p => {
        const text = p.innerText ? p.innerText.trim() : '';
        
        // Filter logic (STRICT):
        // 1. Must start with "Why"
        // 2. Must include "?"
        // 3. Ignore long paragraphs (> 150 chars)
        // 4. Remove duplicates
        if (text.startsWith('Why') && text.includes('?') && text.length <= 150) {
          if (!seen.has(text)) {
            seen.add(text);
            
            // Extract category logic
            let category = "Unknown";
            
            // Target the parent div first to find the category span
            const parentContainer = p.closest('div[data-framer-name]') || p.closest('div');
            if (parentContainer) {
               const span = parentContainer.querySelector('span');
               if (span && span.innerText) {
                 category = span.innerText.trim();
               }
            }
            
            results.push({ problem: text, category });
          }
        }
      });
      return results;
    });

    const top10 = elements.slice(0, 10);
    console.log(`Successfully scraped ${top10.length} relevant problems.`);

    fs.writeFileSync(DATA_FILE, JSON.stringify(top10, null, 2));
    console.log(`Saved to ${DATA_FILE}`);
  } catch (error) {
    console.error("Error scraping problems:", error);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

module.exports = { scrapeProblems };

// Allow direct execution
if (require.main === module) {
  scrapeProblems();
}
