# Contributing to TikTok Trend Decoder

Thank you for your interest in contributing to TikTok Trend Decoder! We're building tools to help creators understand and leverage TikTok trends intelligently.

---

## 🤝 How to Contribute

### Reporting Bugs

1. **Search existing issues:** Check if the bug has already been reported at [github.com/meridian-apps/tiktok-trend-decoder/issues](https://github.com/meridian-apps/tiktok-trend-decoder/issues)
2. **Create a bug report:** Use the "Bug report" template
3. **Provide details:** Include steps to reproduce, expected behavior, and environment details

### Suggesting Features

1. **Check existing requests:** Search for similar feature requests
2. **Use the feature request template:** Provide clear use cases and benefits
3. **Discuss alternatives:** Consider different approaches or solutions

### Submitting Code

1. **Fork the repository**
2. **Create a branch:** `git checkout -b feature/your-feature-name`
3. **Make your changes:** Follow the code style guidelines below
4. **Write tests:** Ensure your changes are tested
5. **Update documentation:** Update README, docs, or comments
6. **Commit your changes:** `git commit -m "Add: your feature description"`
7. **Push to your branch:** `git push origin feature/your-feature-name`
8. **Open a pull request:** Fill out the PR template

---

## 📋 Code Style Guidelines

### Language & Framework

- **Language:** TypeScript
- **Framework:** Next.js 15 (App Router)
- **Data Source:** TikTok Creative Center API (unofficial)
- **Charts:** Recharts for data visualization
- **Linter:** ESLint (Airbnb config)
- **Formatter:** Prettier

### Naming Conventions

- **Components:** PascalCase (e.g., `TrendChart.tsx`, `SoundCard.tsx`, `AnalyticsDashboard.tsx`)
- **Functions:** camelCase (e.g., `fetchTrendingSounds()`, `calculateVelocity()`, `predictPeak()`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `TREND_WINDOW_HOURS`, `MIN_VIDEOS_THRESHOLD`)
- **Files:** kebab-case for utilities (e.g., `tiktok-api.ts`, `trend-calculator.ts`)

### Code Organization

```
src/
├── app/              # Next.js app router pages
│   ├── (routes)/
│   ├── api/          # API routes
│   └── layout.tsx
├── components/       # React components
│   ├── charts/       # Recharts components
│   ├── trends/       # Trend cards, lists
│   └── analytics/    # Analytics dashboard
├── lib/             # Utilities, helpers
│   ├── tiktok.ts     # TikTok API client
│   ├── trends.ts     # Trend calculation algorithms
│   └── predictions.ts # Peak prediction models
└── types/           # TypeScript types
```

### Commenting Guidelines

- **Document TikTok API interactions:** Explain rate limits, authentication, data structures
- **Trend algorithms:** Explain how velocity, acceleration, and peak predictions are calculated
- **Chart data transformations:** Explain data processing steps before rendering
- **Edge cases:** Explain handling of missing data, API errors, rate limit hits

**Example:**

```typescript
/**
 * Calculates trend velocity based on video view growth
 * @param trendData - Array of daily view counts for a sound/hashtag
 * @returns Velocity score (negative = declining, positive = growing)
 * 
 * Algorithm:
 * 1. Calculate daily growth rate: (today - yesterday) / yesterday
 * 2. Apply moving average (3-day window) to smooth noise
 * 3. Normalize by account for viral outliers (cap at 300% daily growth)
 * 4. Return weighted average (recent days weighted higher)
 * 
 * Scores:
 * - <-50: Rapidly declining
 * - -50 to -10: Declining
 * - -10 to 10: Stable
 * - 10 to 50: Growing
 * - >50: Viral growth
 */
function calculateTrendVelocity(trendData: DailyViewCount[]): number {
  // ... implementation
}
```

---

## ✅ Testing Guidelines

### Unit Tests

Test individual functions and components:

```typescript
// Example: __tests__/lib/trends.test.ts
import { calculateTrendVelocity, predictPeak } from '@/lib/trends';

describe('calculateTrendVelocity', () => {
  it('should detect viral growth', () => {
    const trendData = [
      { date: '2026-02-13', views: 10000 },
      { date: '2026-02-14', views: 50000 },
      { date: '2026-02-15', views: 250000 },
    ];
    
    const velocity = calculateTrendVelocity(trendData);
    expect(velocity).toBeGreaterThan(50);
  });
  
  it('should detect declining trends', () => {
    const trendData = [
      { date: '2026-02-13', views: 1000000 },
      { date: '2026-02-14', views: 500000 },
      { date: '2026-02-15', views: 250000 },
    ];
    
    const velocity = calculateTrendVelocity(trendData);
    expect(velocity).toBeLessThan(-10);
  });
});
```

### Integration Tests

Test API routes and data fetching:

```typescript
// Example: __tests__/api/trends.test.ts
import { GET } from '@/app/api/trends/sounds/route';

describe('/api/trends/sounds', () => {
  it('should return trending sounds with metadata', async () => {
    const response = await GET();
    const data = await response.json();
    
    expect(response.status).toBe(200);
    expect(data.sounds).toBeDefined();
    expect(data.sounds.length).toBeGreaterThan(0);
    expect(data.sounds[0]).toHaveProperty('id');
    expect(data.sounds[0]).toHaveProperty('name');
    expect(data.sounds[0]).toHaveProperty('velocity');
  });
});
```

### E2E Tests

Test user workflows with Playwright:

```typescript
// Example: e2e/trend-analysis.spec.ts
import { test, expect } from '@playwright/test';

test('user views trending sounds and sees analytics', async ({ page }) => {
  await page.goto('/');
  
  // Click on first trending sound
  await page.click('[data-testid="trend-sound-card"]:first-child');
  
  // Verify analytics dashboard loads
  await expect(page.locator('[data-testid="analytics-dashboard"]')).toBeVisible();
  
  // Verify charts are rendered
  await expect(page.locator('svg.recharts-wrapper')).toHaveCount(3);
  
  // Verify trend score is displayed
  const score = await page.textContent('[data-testid="trend-score"]');
  expect(parseInt(score || '0')).toBeGreaterThanOrEqual(0);
});
```

### Coverage Goal

Aim for **>80% code coverage**. Run coverage report:

```bash
npm test -- --coverage
```

---

## 🎨 Design Guidelines

### Follow the Meridian Design System

Use `@meridian/ui` components where possible:

```tsx
import { Card, Badge } from '@meridian/ui';

// ✅ Good: Use design system components
<Card>
  <SoundInfo />
  <Badge variant={trend.velocity > 50 ? 'success' : 'default'}>
    {trend.velocity > 50 ? 'Viral' : 'Stable'}
  </Badge>
</Card>

// ❌ Bad: Don't reinvent components
<div className="card">
  <SoundInfo />
  <span className="badge">{trend.velocity > 50 ? 'Viral' : 'Stable'}</span>
</div>
```

### Color Usage

Use design tokens for trend indicators:

```tsx
import { colors } from '@meridian/ui/tokens';

// ✅ Good: Use color tokens for trend status
const getTrendColor = (velocity: number) => {
  if (velocity > 50) return colors.success;  // Green for viral
  if (velocity < -10) return colors.error;   // Red for declining
  return colors.textSecondary;               // Gray for stable
};

// ❌ Bad: Hardcoded trend colors
const getTrendColor = (velocity: number) => {
  if (velocity > 50) return '#8B9A6B';
  if (velocity < -10) return '#C17767';
  return '#9C8A78';
};
```

### Dark Mode

This app is optimized for dark mode (TikTok creator aesthetic):

```tsx
// ✅ Good: Default to dark mode, support light
<div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900">
  Trend charts
</div>

// ❌ Bad: Light-first (doesn't match creator workflow)
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Trend charts
</div>
```

### Responsive Design

Desktop-first (analytics dashboards need space):

```tsx
// ✅ Good: Desktop-first, mobile-optimized
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <TrendCard />
  <TrendCard />
  <TrendCard />
</div>

// ✅ Alternative: Hide complex charts on mobile
<div className="hidden md:block">
  <ComplexChart />
</div>
<div className="md:hidden">
  <SimpleChart />
</div>
```

---

## 📖 Documentation

### Update README if Adding Features

If you add a significant feature:

1. Update the "Features" section
2. Add usage example
3. Update screenshots if UI changes

### Add Inline Comments for Complex Logic

```typescript
/**
 * Peak Prediction Algorithm:
 * Uses logistic regression on historical trend data to predict when a sound/hashtag
 * will peak in popularity.
 * 
 * Features:
 * - Current velocity (growth rate)
 * - Acceleration (change in velocity)
 * - Historical peak patterns (seasonality, day-of-week effects)
 * - Creator engagement rate (comments, duets, stitches per 1k views)
 * 
 * Outputs:
 * - Predicted peak date (with confidence interval)
 * - Predicted peak view count (range)
 * - Recommended posting window (48 hours before peak)
 */
function predictTrendPeak(trendData: TrendData): PeakPrediction {
  // ... ML model logic
}
```

### Update API Documentation

If you change API endpoints:

```typescript
/**
 * GET /api/trends/sounds
 * Fetches trending sounds from TikTok Creative Center
 * 
 * @param {string} period - Time period: '24h' | '7d' | '30d' (default: '24h')
 * @param {number} limit - Number of results (default: 50, max: 100)
 * @returns {TrendingSound[]} - Array of trending sounds with metadata
 * @throws {429} - If TikTok API rate limit hit
 * @throws {503} - If TikTok API is unavailable
 */
export async function GET(request: NextRequest) {
  // ... implementation
}
```

---

## 🚀 Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Build for production
npm run build

# Start production server
npm start
```

### Before Committing

```bash
# Format code
npm run format

# Lint code
npm run lint

# Run tests
npm test

# Type check
npm run type-check
```

### Commit Message Format

Follow conventional commits:

```
feat: add hashtag trend tracking
fix: resolve velocity calculation bug for viral trends
docs: update peak prediction algorithm documentation
style: format code with Prettier
refactor: simplify chart data processing
test: add unit tests for trend velocity
chore: update Recharts to version 3.x
```

---

## 📦 Release Process

Maintainers handle releases:

1. **Version bump:** Update `package.json` version (semantic versioning)
2. **Changelog:** Add entry to `CHANGELOG.md`
3. **Tag:** `git tag -a v1.x.x -m "Release version 1.x.x"`
4. **Push:** `git push origin v1.x.x`
5. **Deploy:** Vercel auto-deploys on tag push

---

## 💬 Communication

- **GitHub Issues:** For bugs and feature requests
- **Discussions:** For questions and ideas
- **Discord:** [Join the community](https://discord.gg/meridian-apps) (for real-time chat)

---

## 🙏 Code of Conduct

Be respectful, constructive, and inclusive. We're all here to build something great together.

**Examples of acceptable behavior:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community

**Examples of unacceptable behavior:**
- Trolling, insulting/derogatory comments, personal/political attacks
- Public or private harassment
- Publishing others' private information (doxing)
- Unprofessional conduct

---

## 🌟 Areas to Contribute

### High Priority

- **[Data Sources]** Add TikTok API fallbacks (unofficial APIs, web scraping)
- **[Algorithms]** Improve peak prediction accuracy (train on historical data)
- **[Performance]** Optimize chart rendering (virtualization for large datasets)
- **[Rate Limiting]] Implement smart caching (reduce TikTok API calls)

### Medium Priority

- **[Features]] Hashtag tracking (beyond just sounds)
- **[Features]] Creator alerts (notify when followed creator starts trending)
- **[Features]] Trend comparison (compare two sounds/hashtags side-by-side)
- **[Analytics]] Demographic breakdowns (age, location of trend audience)

### Low Priority

- **[Integrations]] Cross-platform tracking (Instagram Reels, YouTube Shorts)
- **[Features]] Trend collaboration (find other creators using same sound)
- **[Monetization]] Sponsored trend alerts (brand partnership opportunities)

---

**Happy contributing! 🎉**

---

*Built with ❤️ by [Meridian App House](https://meridianapphouse.com)*
