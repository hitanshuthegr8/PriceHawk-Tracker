"use server"

import { spawn } from 'child_process';
import path from 'path';
import { existsSync } from 'fs';

interface ScrapedProduct {
  url: string;
  title: string;
  currentPrice: number;
  originalPrice: number;
  currency: string;
  image: string;
  discountRate: number;
  category: string;
  reviewsCount: number;
  stars: number;
  isOutOfStock: boolean;
  description: string;
  lowestPrice: number;
  highestPrice: number;
  averagePrice: number;
  priceHistory: any[];
}

interface ScraperResult {
  success: boolean;
  data?: ScrapedProduct;
  error?: string;
}

/**
 * Get the Python executable path (venv or system)
 */
function getPythonPath(): string {
  const venvPython = path.join(process.cwd(), 'scraper', 'venv', 'Scripts', 'python.exe');
  if (existsSync(venvPython)) {
    return venvPython;
  }
  // Fallback to system Python
  return 'python';
}

/**
 * Execute the Python Selenium scraper
 */
async function executePythonScraper(url: string, headless: boolean = false): Promise<ScraperResult> {
  return new Promise((resolve) => {
    const scraperPath = path.join(process.cwd(), 'scraper', 'amazon_scraper.py');
    const pythonPath = getPythonPath();

    console.log('🐍 Launching Python Selenium scraper...');
    console.log(`📂 Python: ${pythonPath}`);
    console.log(`📂 Scraper: ${scraperPath}`);
    console.log(`🔗 URL: ${url}`);
    console.log(`👁️ Headless: ${headless}`);

    const args = [scraperPath, url];
    if (headless) {
      args.push('--headless');
    }

    const pythonProcess = spawn(pythonPath, args, {
      cwd: process.cwd(),
      env: { ...process.env },
    });

    let stdout = '';
    let stderr = '';

    pythonProcess.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      stderr += data.toString();
      console.log('📋 Scraper:', data.toString().trim());
    });

    pythonProcess.on('close', (code) => {
      console.log(`🏁 Scraper exited with code: ${code}`);

      if (code !== 0 && !stdout.includes('"success"')) {
        resolve({
          success: false,
          error: `Scraper failed (code ${code}): ${stderr}`,
        });
        return;
      }

      try {
        // Find JSON in output (might have log lines before it)
        const jsonMatch = stdout.match(/\{[\s\S]*"success"[\s\S]*\}/);
        if (jsonMatch) {
          const result = JSON.parse(jsonMatch[0]);
          resolve(result);
        } else {
          resolve({
            success: false,
            error: 'No JSON output from scraper',
          });
        }
      } catch (parseError: any) {
        resolve({
          success: false,
          error: `Parse error: ${parseError.message}`,
        });
      }
    });

    pythonProcess.on('error', (error) => {
      resolve({
        success: false,
        error: `Failed to start scraper: ${error.message}`,
      });
    });

    // Timeout after 3 minutes
    setTimeout(() => {
      pythonProcess.kill('SIGTERM');
      resolve({
        success: false,
        error: 'Scraper timeout (3 minutes)',
      });
    }, 180000);
  });
}

/**
 * Scrape an Amazon product page using Selenium
 */
export async function scrapeAmazonProduct(url: string): Promise<ScrapedProduct | null> {
  if (!url) {
    console.error('❌ No URL provided');
    return null;
  }

  if (!url.includes('amazon.')) {
    throw new Error('Invalid Amazon URL');
  }

  console.log('🚀 Starting Amazon scrape...');

  try {
    // Try with visible browser first (better success rate)
    let result = await executePythonScraper(url, false);

    if (!result.success && result.error?.includes('timeout')) {
      // If timeout, try headless as fallback
      console.log('⏱️ Timeout, trying headless mode...');
      result = await executePythonScraper(url, true);
    }

    if (!result.success || !result.data) {
      throw new Error(result.error || 'Scraping failed');
    }

    console.log('✅ Scraped:', result.data.title?.substring(0, 50));
    return result.data;

  } catch (error: any) {
    console.error('❌ Error:', error.message);
    throw error;
  }
}

/**
 * Test scraper health
 */
export async function testScraperHealth(): Promise<{ success: boolean; message: string }> {
  const pythonPath = getPythonPath();

  return new Promise((resolve) => {
    const proc = spawn(pythonPath, ['--version']);
    let version = '';

    proc.stdout.on('data', (data) => { version += data.toString(); });
    proc.stderr.on('data', (data) => { version += data.toString(); });

    proc.on('close', (code) => {
      resolve({
        success: code === 0,
        message: code === 0 ? `Python: ${version.trim()}` : 'Python not available',
      });
    });

    proc.on('error', () => {
      resolve({ success: false, message: 'Python not installed' });
    });
  });
}