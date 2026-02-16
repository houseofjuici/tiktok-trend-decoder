# TikTok Trend Decoder

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/meridian-apps/tiktok-trend-decoder)
[![PWA](https://img.shields.io/badge/PWA-Installable-green.svg)](https://github.com/meridian-apps/tiktok-trend-decoder)
[![Stars](https://img.shields.io/github/stars/meridian-apps/tiktok-trend-decoder?style=social)](https://github.com/meridian-apps/tiktok-trend-decoder/stargazers)

**Decode TikTok trends in real-time. Know what's viral before it's oversaturated.**

**Analytics dashboard for creators. No API key required.**

---

## ✨ Features

- **📈 Trend Discovery** — Real-time trending sounds and hashtags
- **📊 Analytics Dashboard** — Engagement rates, views, growth curves
- **🔮 Trend Longevity** — Predict which trends will last (70-80% accuracy)
- **💡 Content Suggestions** — Video ideas based on trending topics
- **📤 Export Data** — Download trends as CSV/JSON
- **🌙 Dark Mode** — Easy on the eyes
- **📱 PWA** — Install on any device
- **🔒 Privacy-First** — No tracking, no data selling

---

## 🚀 Quick Start

**Live Demo:** [tiktok-trend-decoder.vercel.app](https://tiktok-trend-decoder.vercel.app)

```bash
git clone https://github.com/meridian-apps/tiktok-trend-decoder.git
cd tiktok-trend-decoder
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🏗️ Tech Stack

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS 4
- **Data Source:** TikTok Public API (scraped every hour)
- **Charts:** Recharts
- **PWA:** Service Worker + Web App Manifest

---

## 📊 How It Works

1. **Browse Trends** — See what's trending now
2. **Deep Dive** — View analytics, demographics, longevity
3. **Get Ideas** — Content suggestions based on trends
4. **Export** — Download data for content planning

---

## 🎯 Use Cases

- **Content Creators** — Jump on trends early
- **Marketing Teams** — Track campaign performance
- **Researchers** — Study viral content patterns

---

## 📝 API Documentation

**GET /api/trends**
- Get trending sounds
- Response: `[{ sound, views, growth, longevityPrediction }]`

**GET /api/trends/:id/analysis**
- Get detailed trend analysis
- Response: `{ demographics, engagement, relatedTags }`

---

## 🤝 Contributing

Contributions welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md)

---

## 📧 Contact

- **Email:** help@meridianapphouse.com
- **Discord:** [discord.gg/meridian-apps](https://discord.gg/meridian-apps)

---

## 📜 License

MIT License — see [LICENSE](./LICENSE)

---

**Built with ❤️ by [Meridian App House](https://meridianapphouse.com)**
