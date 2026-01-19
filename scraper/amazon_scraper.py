#!/usr/bin/env python3
"""
🦅 PriceHawk Amazon Scraper - Production Ready v6.0
====================================================
Optimized, working Selenium scraper for Amazon products.

Author: PriceHawk Team
Version: 6.0.0
"""

import json
import sys
import time
import random
import re
import logging
from typing import Optional, Dict, Any
from dataclasses import dataclass, asdict
from pathlib import Path

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

try:
    import chromedriver_autoinstaller
    from selenium import webdriver
    from selenium.webdriver.chrome.options import Options
    from selenium.webdriver.common.by import By
    from selenium.webdriver.support.ui import WebDriverWait
    from selenium.webdriver.support import expected_conditions as EC
    from selenium.common.exceptions import TimeoutException, WebDriverException
    from bs4 import BeautifulSoup
except ImportError as e:
    logger.error(f"Missing: {e}")
    sys.exit(1)

# Auto-install matching ChromeDriver
chromedriver_autoinstaller.install()


@dataclass
class ProductData:
    url: str
    title: str
    currentPrice: float
    originalPrice: float
    currency: str
    image: str
    discountRate: int
    category: str
    reviewsCount: int
    stars: float
    isOutOfStock: bool
    description: str
    lowestPrice: float
    highestPrice: float
    averagePrice: float
    priceHistory: list


class AmazonScraper:
    """Production-ready Amazon scraper."""
    
    PRICE_SELECTORS = [
        "#corePriceDisplay_desktop_feature_div span.a-price-whole",
        "span.priceToPay span.a-price-whole",
        "#corePrice_feature_div span.a-price span.a-offscreen",
        "span.apexPriceToPay span.a-offscreen",
        "#priceblock_ourprice",
        "#priceblock_dealprice",
        ".a-price.aok-align-center span.a-offscreen",
        "#newBuyBoxPrice",
        "#price_inside_buybox",
        ".a-price span.a-offscreen",
        "#tp_price_block_total_price_ww span.a-offscreen",
    ]
    
    TITLE_SELECTORS = [
        "#productTitle",
        "#title span",
        "h1 span#productTitle",
        "span#productTitle",
        "h1#title span",
    ]
    
    USER_AGENTS = [
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
    ]
    
    def __init__(self, headless: bool = False):
        self.headless = headless
        self.driver = None
        
    def _init_driver(self):
        """Initialize Chrome."""
        logger.info("🚀 Starting browser...")
        
        options = Options()
        
        ua = random.choice(self.USER_AGENTS)
        options.add_argument(f'--user-agent={ua}')
        options.add_argument('--window-size=1920,1080')
        options.add_argument('--start-maximized')
        options.add_argument('--disable-blink-features=AutomationControlled')
        options.add_argument('--disable-dev-shm-usage')
        options.add_argument('--no-sandbox')
        options.add_argument('--disable-gpu')
        options.add_argument('--lang=en-US,en')
        options.add_argument('--disable-extensions')
        options.add_argument('--disable-infobars')
        
        options.add_experimental_option('excludeSwitches', ['enable-automation'])
        options.add_experimental_option('useAutomationExtension', False)
        
        prefs = {
            'profile.default_content_setting_values.notifications': 2,
            'credentials_enable_service': False,
        }
        options.add_experimental_option('prefs', prefs)
        
        if self.headless:
            options.add_argument('--headless=new')
        
        self.driver = webdriver.Chrome(options=options)
        self.driver.set_page_load_timeout(60)
        
        # Anti-detection
        self.driver.execute_cdp_cmd('Page.addScriptToEvaluateOnNewDocument', {
            'source': '''
                Object.defineProperty(navigator, 'webdriver', {get: () => undefined});
                Object.defineProperty(navigator, 'plugins', {get: () => [1,2,3,4,5]});
            '''
        })
        
        logger.info("✅ Browser ready")
    
    def _delay(self, min_s=2, max_s=4):
        time.sleep(random.uniform(min_s, max_s))
    
    def _scroll(self):
        if not self.driver:
            return
        try:
            for y in [300, 600, 900, 500, 0]:
                self.driver.execute_script(f"window.scrollTo({{top:{y}, behavior:'smooth'}});")
                time.sleep(0.3)
        except:
            pass
    
    def _extract_price(self, soup) -> float:
        for sel in self.PRICE_SELECTORS:
            try:
                elem = soup.select_one(sel)
                if elem:
                    text = elem.get_text(strip=True)
                    # Remove currency symbols and commas
                    cleaned = re.sub(r'[^\d.,]', '', text).replace(',', '')
                    match = re.search(r'(\d+\.?\d*)', cleaned)
                    if match:
                        price = float(match.group(1))
                        if price > 0:
                            return price
            except:
                continue
        return 0.0
    
    def _extract_text(self, soup, sel, default=""):
        try:
            elem = soup.select_one(sel)
            return elem.get_text(strip=True) if elem else default
        except:
            return default
    
    def _extract_image(self, soup):
        for sel in ['#landingImage', '#imgBlkFront', '.a-dynamic-image']:
            try:
                img = soup.select_one(sel)
                if img:
                    dyn = img.get('data-a-dynamic-image')
                    if dyn:
                        images = json.loads(dyn)
                        if images:
                            return list(images.keys())[0]
                    src = img.get('src', '')
                    if src and not src.startswith('data:'):
                        return src
            except:
                continue
        return ""
    
    def _is_captcha_page(self, soup) -> bool:
        """Check if we hit a CAPTCHA page (not just any mention of robot)."""
        # Look for specific CAPTCHA elements
        captcha_indicators = [
            soup.select_one('form[action*="validateCaptcha"]'),
            soup.select_one('#captchacharacters'),
            soup.select_one('input[name="amzn"]'),
        ]
        return any(captcha_indicators)
    
    def scrape(self, url: str, retries: int = 2) -> Optional[Dict[str, Any]]:
        if not url or 'amazon' not in url.lower():
            return None
        
        for attempt in range(retries):
            try:
                if attempt > 0:
                    logger.info(f"🔄 Retry {attempt + 1}/{retries}")
                    self._delay(4, 8)
                    if self.driver:
                        self.driver.quit()
                        self.driver = None
                
                if not self.driver:
                    self._init_driver()
                
                # Navigate to product
                logger.info(f"🌐 Loading product page...")
                self.driver.get(url)
                self._delay(3, 5)
                self._scroll()
                
                # Wait for page to load
                try:
                    WebDriverWait(self.driver, 15).until(
                        EC.presence_of_element_located((By.CSS_SELECTOR, "#productTitle, #title, h1, body"))
                    )
                except TimeoutException:
                    logger.warning("⏰ Page load timeout")
                
                html = self.driver.page_source
                soup = BeautifulSoup(html, 'lxml')
                
                # Check for actual CAPTCHA page
                if self._is_captcha_page(soup):
                    logger.warning("🤖 CAPTCHA detected!")
                    debug_file = Path(__file__).parent / f'debug_{attempt}.html'
                    with open(debug_file, 'w', encoding='utf-8') as f:
                        f.write(html)
                    continue
                
                # Extract title using multiple selectors
                title = ""
                for sel in self.TITLE_SELECTORS:
                    title = self._extract_text(soup, sel)
                    if title and len(title) > 5:
                        break
                
                if not title:
                    logger.error("❌ No title found")
                    debug_file = Path(__file__).parent / f'debug_{attempt}.html'
                    with open(debug_file, 'w', encoding='utf-8') as f:
                        f.write(html)
                    logger.info(f"📄 Saved debug: {debug_file}")
                    continue
                
                logger.info(f"📦 Found: {title[:50]}...")
                
                # Extract all data
                price = self._extract_price(soup)
                
                currency_elem = soup.select_one('.a-price-symbol')
                currency = currency_elem.get_text(strip=True) if currency_elem else '$'
                
                discount = 0
                discount_text = self._extract_text(soup, '.savingsPercentage')
                if discount_text:
                    m = re.search(r'\d+', discount_text)
                    discount = int(m.group()) if m else 0
                
                reviews = 0
                reviews_text = self._extract_text(soup, '#acrCustomerReviewText')
                if reviews_text:
                    m = re.search(r'[\d,]+', reviews_text.replace(',', ''))
                    reviews = int(m.group()) if m else 0
                
                stars = 0.0
                stars_text = self._extract_text(soup, 'span.a-icon-alt')
                if stars_text:
                    m = re.search(r'(\d+\.?\d*)', stars_text)
                    stars = float(m.group(1)) if m else 0.0
                
                availability = self._extract_text(soup, '#availability span').lower()
                out_of_stock = 'unavail' in availability or 'out of stock' in availability
                
                result = ProductData(
                    url=url,
                    title=title,
                    currentPrice=price,
                    originalPrice=price,
                    currency=currency,
                    image=self._extract_image(soup),
                    discountRate=discount,
                    category=self._extract_text(soup, '#wayfinding-breadcrumbs_feature_div li:last-child a') or 'General',
                    reviewsCount=reviews,
                    stars=stars,
                    isOutOfStock=out_of_stock,
                    description=self._extract_text(soup, '#feature-bullets')[:500],
                    lowestPrice=price,
                    highestPrice=price,
                    averagePrice=price,
                    priceHistory=[]
                )
                
                logger.info(f"✅ Success! {currency}{price}")
                return asdict(result)
                
            except Exception as e:
                logger.error(f"❌ {str(e)[:80]}")
        
        return None
    
    def close(self):
        if self.driver:
            try:
                self.driver.quit()
            except:
                pass
        logger.info("🔒 Closed")
    
    def __enter__(self):
        return self
    
    def __exit__(self, *_):
        self.close()


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "error": "Usage: python amazon_scraper.py <url>"}))
        sys.exit(1)
    
    url = sys.argv[1]
    headless = "--headless" in sys.argv
    
    try:
        with AmazonScraper(headless=headless) as scraper:
            result = scraper.scrape(url)
            if result:
                print(json.dumps({"success": True, "data": result}, indent=2))
            else:
                print(json.dumps({"success": False, "error": "Scraping failed"}))
                sys.exit(1)
    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))
        sys.exit(1)


if __name__ == "__main__":
    main()
