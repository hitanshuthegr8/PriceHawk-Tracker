<div align="center">

<!-- Animated Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,14,25,27&height=180&section=header&text=🦅%20PriceHawk&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Hunt%20the%20Best%20Deals%20on%20Amazon&descSize=18&descAlignY=55"/>

<!-- Animated Typing -->
<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&multiline=true&repeat=false&random=false&width=700&height=100&lines=Track+Prices+%F0%9F%93%88+%7C+Get+Alerts+%F0%9F%94%94+%7C+Save+Money+%F0%9F%92%B0;Never+Miss+a+Deal+Again!+%F0%9F%8E%AF" alt="Typing SVG" /></a>

<!-- Badges Row -->
<p>
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white"/>
  <img src="https://img.shields.io/badge/Selenium-43B02A?style=for-the-badge&logo=selenium&logoColor=white"/>
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
</p>

<!-- Status Badges -->
<p>
  <img src="https://img.shields.io/github/license/hitanshuthegr8/PriceHawk-Tracker?style=flat-square&color=f59e0b"/>
  <img src="https://img.shields.io/github/stars/hitanshuthegr8/PriceHawk-Tracker?style=flat-square&color=f59e0b"/>
  <img src="https://img.shields.io/github/forks/hitanshuthegr8/PriceHawk-Tracker?style=flat-square&color=f59e0b"/>
  <img src="https://img.shields.io/github/issues/hitanshuthegr8/PriceHawk-Tracker?style=flat-square&color=f59e0b"/>
</p>

<!-- Animated Divider -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

</div>

## 🦅 What is PriceHawk?

<img align="right" src="https://media.giphy.com/media/Y4ak9Ki2GZCbJxAnJD/giphy.gif" width="300"/>

**PriceHawk** is a powerful Amazon price tracking application that **hunts the best deals** for you! 

Built with cutting-edge technology and a production-ready **Selenium scraper** that bypasses Amazon's anti-bot detection.

### ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🔍 **Smart Scraping** | Selenium-powered with anti-bot bypass |
| 📊 **Price History** | Track price changes over time |
| 📧 **Email Alerts** | Instant notifications on price drops |
| 🛡️ **Stock Alerts** | Know when products are back in stock |
| 📱 **Responsive** | Beautiful UI on all devices |
| ⚡ **Fast** | Optimized for performance |

<br clear="right"/>

<!-- Animated Divider -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

## 🛠️ Tech Stack

<div align="center">
<table>
<tr>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=nextjs" width="48" height="48" alt="Next.js" />
<br>Next.js 14
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br>React
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" />
<br>TypeScript
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="Tailwind" />
<br>TailwindCSS
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=mongodb" width="48" height="48" alt="MongoDB" />
<br>MongoDB
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=python" width="48" height="48" alt="Python" />
<br>Python
</td>
<td align="center" width="100">
<img src="https://skillicons.dev/icons?i=selenium" width="48" height="48" alt="Selenium" />
<br>Selenium
</td>
</tr>
</table>
</div>

## 🚀 Quick Start

<details>
<summary><b>📋 Prerequisites</b></summary>

- Node.js 18+
- Python 3.8+
- Google Chrome
- MongoDB Atlas account

</details>

### ⚡ Installation

```bash
# Clone the repository
git clone https://github.com/hitanshuthegr8/PriceHawk-Tracker.git

# Navigate to directory
cd PriceHawk

# Install dependencies
npm install

# Set up Python scraper (Windows)
setup-scraper.bat

# Or manually
cd scraper && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt
```

### 🔧 Configuration

Create a `.env` file in the root directory:

```env
# 🗄️ MongoDB
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/pricehawk

# 📧 Email (Gmail App Password)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### 🏃 Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

<!-- Animated Divider -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

## 📁 Project Structure

```
🦅 PriceHawk
├── 📂 app/                 # Next.js App Router
│   ├── 📂 api/            # API Routes
│   ├── 📂 products/       # Product Pages
│   └── 📄 page.tsx        # Home Page
├── 📂 components/          # React Components
├── 📂 lib/                 # Utilities
│   ├── 📂 actions/        # Server Actions
│   ├── 📂 models/         # MongoDB Models
│   ├── 📂 nodemailer/     # Email Service
│   └── 📂 scraper/        # Scraper Bridge
├── 📂 scraper/             # Python Selenium
│   ├── 🐍 amazon_scraper.py
│   └── 📄 requirements.txt
└── 📂 public/              # Static Assets
```

## 📸 Screenshots

<div align="center">
<table>
<tr>
<td><img src="https://via.placeholder.com/400x250/f59e0b/ffffff?text=PriceHawk+Homepage" alt="Homepage"/></td>
<td><img src="https://via.placeholder.com/400x250/d97706/ffffff?text=Product+Tracking" alt="Product"/></td>
</tr>
<tr>
<td align="center"><b>🏠 Homepage</b></td>
<td align="center"><b>📊 Product Tracking</b></td>
</tr>
</table>
</div>

## 🧪 Test the Scraper

```bash
cd scraper
venv\Scripts\python.exe amazon_scraper.py https://www.amazon.com/dp/B0D1XD1ZV3
```

**Output:**
```json
{
  "success": true,
  "data": {
    "title": "Apple AirPods Pro 2...",
    "currentPrice": 249.00,
    "stars": 4.6,
    "reviewsCount": 44104
  }
}
```

<!-- Animated Divider -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

## 🤝 Contributing

<div align="center">

Contributions are **welcome**! 

<a href="https://github.com/hitanshuthegr8/PriceHawk-Tracker/fork">
  <img src="https://img.shields.io/badge/Fork-Repository-f59e0b?style=for-the-badge&logo=github"/>
</a>

</div>

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

<!-- Animated Divider -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

<div align="center">

## 💖 Support

If you found this project useful, give it a ⭐!

<a href="https://github.com/hitanshuthegr8/PriceHawk-Tracker/stargazers">
  <img src="https://img.shields.io/github/stars/hitanshuthegr8/PriceHawk-Tracker?style=social" alt="Stars"/>
</a>

### 👨‍💻 Author

Made with ❤️ by **[Hitanshu](https://github.com/hitanshuthegr8)**

<a href="https://github.com/hitanshuthegr8">
  <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white"/>
</a>

</div>

<!-- Animated Footer -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,14,25,27&height=120&section=footer"/>
