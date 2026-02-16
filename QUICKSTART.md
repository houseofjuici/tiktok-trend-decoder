# Quick Start Guide - TikTok Trend Decoder

## 🚀 Running the App

### Option 1: Development Server (Recommended for testing)

```bash
cd /Users/ineluxx/.openclaw/workspace/tiktok-trend-decoder

# Install dependencies (first time only)
npm install

# Run development server
npm run dev
```

Then open http://localhost:3000 in your browser.

### Option 2: Production Build

```bash
cd /Users/ineluxx/.openclaw/workspace/tiktok-trend-decoder

# Build for production
npm run build

# Start production server
npm start
```

Then open http://localhost:3000 in your browser.

## 📊 First Time Setup

When you first open the app, click the **"🔄 Seed Data"** button in the header to initialize the database with mock trend data.

You should see:
- 12 trends appear in the feed
- 3 early warning trends (marked with red badges)
- Stats showing total trends and early warnings

## 🎯 Testing the Features

### 1. View Trend Feed
- Browse the 12 trending hashtags, audio, and challenges
- See growth rates, usage counts, and trending scores
- Look for red "EARLY WARNING" badges on high-growth trends

### 2. Click a Trend
- Click any trend card to see detailed view
- View the interactive growth chart (14-day history)
- See top creators and example video links
- Check the early warning banner for viral potential trends

### 3. Search Trends
- Use the search bar to find specific trends
- Try searching for "clean" to find #CleanTok
- Filter by type (hashtag, audio, challenge)
- Filter by growth rate (50%+, 100%+, 150%+)

### 4. Export CSV
- Click the **"📥 Export CSV"** button in the header
- A CSV file will download with all trend data
- Open in Excel or Google Sheets to analyze

## 🛑 Stopping the Server

To stop the development server:
- Press `Ctrl+C` in the terminal where `npm run dev` is running

Or if running in background:
```bash
# Find the process
ps aux | grep "next dev"

# Kill the process (replace PID with actual process ID)
kill <PID>
```

## 📁 Project Structure

```
tiktok-trend-decoder/
├── src/
│   ├── app/
│   │   ├── api/              # Backend API routes
│   │   │   ├── trends/       # Trend endpoints
│   │   │   ├── search/       # Search endpoint
│   │   │   ├── export/       # CSV export
│   │   │   └── seed/         # Database seeding
│   │   ├── page.tsx          # Main page
│   │   └── layout.tsx        # Root layout
│   ├── components/           # React components
│   │   ├── TrendCard.tsx
│   │   ├── TrendDetailsModal.tsx
│   │   └── SearchBar.tsx
│   ├── lib/                  # Utilities & database
│   │   ├── db.ts             # SQLite setup
│   │   ├── mockData.ts       # Mock trend data
│   │   └── trendService.ts   # Business logic
│   └── types/                # TypeScript types
│       └── index.ts
├── data/                     # SQLite database (auto-created)
├── README.md                 # Full documentation
├── MVP_BUILD_REPORT.md       # Build report
└── QUICKSTART.md             # This file
```

## 🔧 Troubleshooting

### "Database is locked" error
- Delete the `data/` folder and restart the server
- The database will be recreated automatically

### Trends not showing
- Click the "🔄 Seed Data" button to initialize the database
- Check browser console for errors

### Port 3000 already in use
- Change the port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

## 📖 Documentation

- **README.md** - Full documentation with setup instructions
- **MVP_BUILD_REPORT.md** - Detailed build report with test results

## ✅ MVP Features

All core features are working:
- ✅ Trend feed with 12 trends
- ✅ Trend details with interactive charts
- ✅ Early warning system (3 trends flagged)
- ✅ Search and filtering
- ✅ CSV export
- ✅ Responsive design (mobile, tablet, desktop)

## ⚠️ Important Notes

- This MVP uses **mock data** for demonstration
- No real TikTok API integration (requires authentication)
- Data refreshes manually via "Seed Data" button
- No user accounts or authentication
- TikTok only (no YouTube Shorts or Instagram Reels)

See MVP_BUILD_REPORT.md for V2 next steps and platform risks.

---

**Status:** ✅ MVP Complete - Ready for Demo

**Build Time:** ~3 hours (within 4-hour timebox)
