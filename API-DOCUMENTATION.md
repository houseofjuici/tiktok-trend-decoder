# TikTok Trend Decoder - API Documentation

**Version:** 1.0.0
**Base URL:** `https://your-domain.com/api`
**Authentication:** None required (public API)

---

## Overview

The TikTok Trend Decoder API provides trend analysis and discovery capabilities for TikTok trends. It allows you to browse, search, and export trending content with growth metrics and engagement data.

---

## Endpoints

### 1. Get All Trends

Retrieve all trends with optional limit.

**Endpoint:** `GET /api/trends`

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `limit` | integer | No | 20 | Maximum number of trends to return |

**Example Request:**
```bash
curl "https://your-domain.com/api/trends?limit=50"
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "trend_1234567890",
      "title": "Fast-Paced Transition Challenge",
      "description": "Rapid outfit/location transitions synced to trending audio",
      "type": "challenge",
      "hashtags": ["#transition", "#challenge", "#fyp"],
      "engagementRate": 8.5,
      "views": "150M-200M",
      "growthRate": 25.3,
      "posts": "500K-750K",
      "difficulty": "medium",
      "createdAt": "2026-02-10T05:00:00.000Z",
      "updatedAt": "2026-02-15T12:30:00.000Z"
    }
  ],
  "count": 1
}
```

**Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to fetch trends"
}
```

---

### 2. Get Trend by ID

Retrieve a single trend by its ID.

**Endpoint:** `GET /api/trends/{id}`

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Trend ID |

**Example Request:**
```bash
curl "https://your-domain.com/api/trends/trend_1234567890"
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "trend_1234567890",
    "title": "Fast-Paced Transition Challenge",
    "description": "Rapid outfit/location transitions synced to trending audio",
    "type": "challenge",
    "hashtags": ["#transition", "#challenge", "#fyp"],
    "engagementRate": 8.5,
    "views": "150M-200M",
    "growthRate": 25.3,
    "posts": "500K-750K",
    "difficulty": "medium",
    "createdAt": "2026-02-10T05:00:00.000Z",
    "updatedAt": "2026-02-15T12:30:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Trend not found"
}
```

**Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to fetch trend"
}
```

---

### 3. Search Trends

Search trends by keyword with optional filters.

**Endpoint:** `GET /api/search`

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `q` | string | Yes | - | Search query |
| `type` | string | No | - | Filter by trend type (challenge, sound, effect, format) |
| `minGrowthRate` | number | No | - | Minimum growth rate filter |

**Example Request:**
```bash
curl "https://your-domain.com/api/search?q=transition&type=challenge&minGrowthRate=20"
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "trend_1234567890",
      "title": "Fast-Paced Transition Challenge",
      "description": "Rapid outfit/location transitions synced to trending audio",
      "type": "challenge",
      "hashtags": ["#transition", "#challenge", "#fyp"],
      "engagementRate": 8.5,
      "views": "150M-200M",
      "growthRate": 25.3,
      "posts": "500K-750K",
      "difficulty": "medium",
      "createdAt": "2026-02-10T05:00:00.000Z",
      "updatedAt": "2026-02-15T12:30:00.000Z"
    }
  ],
  "count": 1
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Query parameter \"q\" is required"
}
```

**Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to search trends"
}
```

---

### 4. Export Trends

Export all trends as CSV file.

**Endpoint:** `GET /api/export`

**Example Request:**
```bash
curl "https://your-domain.com/api/export" -o trends.csv
```

**Response (200 OK):**
```
Content-Type: text/csv
Content-Disposition: attachment; filename="tiktok-trends.csv"

id,title,description,type,hashtags,engagementRate,views,growthRate,posts,difficulty,createdAt,updatedAt
trend_1234567890,Fast-Paced Transition Challenge,Rapid outfit/location transitions synced to trending audio,challenge,"#transition,#challenge,#fyp",8.5,150M-200M,25.3,500K-750K,medium,2026-02-10T05:00:00.000Z,2026-02-15T12:30:00.000Z
```

**Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to export trends"
}
```

---

### 5. Seed Database

Initialize and seed the database with mock trend data (for development/testing).

**Endpoint:** `POST /api/seed`

**Example Request:**
```bash
curl -X POST "https://your-domain.com/api/seed"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Database seeded successfully"
}
```

**Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Failed to seed database"
}
```

---

## Data Models

### Trend Object

| Property | Type | Description |
|----------|------|-------------|
| `id` | string | Unique trend identifier |
| `title` | string | Trend title |
| `description` | string | Trend description |
| `type` | string | Trend type: challenge, sound, effect, or format |
| `hashtags` | string[] | Associated hashtags |
| `engagementRate` | number | Engagement rate percentage (0-100) |
| `views` | string | View count range (e.g., "150M-200M") |
| `growthRate` | number | Growth rate percentage |
| `posts` | string | Post count range (e.g., "500K-750K") |
| `difficulty` | string | Difficulty level: easy, medium, or hard |
| `createdAt` | string | ISO 8601 creation timestamp |
| `updatedAt` | string | ISO 8601 last update timestamp |

---

## Trend Types

- **challenge** - User challenge trends (dances, skits, transitions)
- **sound** - Trending audio/music
- **effect** - Visual effects and filters
- **format** - Video format trends (POV, before/after)

---

## Rate Limiting

No rate limiting is currently implemented. Please use responsibly.

---

## Errors

| Status Code | Error | Description |
|-------------|-------|-------------|
| 400 | Bad Request | Missing or invalid parameters |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error occurred |

---

## Integration Examples

### JavaScript/TypeScript

```typescript
// Get all trends
async function getTrends(limit = 20) {
  const response = await fetch(`/api/trends?limit=${limit}`);
  const data = await response.json();
  return data.data;
}

// Search trends
async function searchTrends(query: string, type?: string) {
  const params = new URLSearchParams({ q: query });
  if (type) params.append('type', type);

  const response = await fetch(`/api/search?${params}`);
  const data = await response.json();
  return data.data;
}

// Get trend by ID
async function getTrend(id: string) {
  const response = await fetch(`/api/trends/${id}`);
  const data = await response.json();
  return data.data;
}

// Export trends
async function exportTrends() {
  const response = await fetch('/api/export');
  const csv = await response.text();
  return csv;
}

// Usage
const trends = await getTrends(50);
const challengeTrends = await searchTrends('transition', 'challenge');
const trend = await getTrend('trend_1234567890');
const csvData = await exportTrends();
```

### Python

```python
import requests
import pandas as pd

BASE_URL = 'https://your-domain.com/api'

def get_trends(limit=20):
    response = requests.get(f'{BASE_URL}/trends', params={'limit': limit})
    return response.json()['data']

def search_trends(query, type=None):
    params = {'q': query}
    if type:
        params['type'] = type
    response = requests.get(f'{BASE_URL}/search', params=params)
    return response.json()['data']

def get_trend(trend_id):
    response = requests.get(f'{BASE_URL}/trends/{trend_id}')
    return response.json()['data']

def export_trends():
    response = requests.get(f'{BASE_URL}/export')
    return response.text

# Usage
trends = get_trends(50)
challenge_trends = search_trends('transition', type='challenge')
trend = get_trend('trend_1234567890')
csv_data = export_trends()

# Load into pandas DataFrame
df = pd.read_csv(pd.compat.StringIO(csv_data))
print(df.head())
```

---

## Notes

- All timestamps are in ISO 8601 format
- Trend data is simulated for MVP (production would use TikTok API)
- Growth rates are calculated as percentage increase over 7 days
- Engagement rates are calculated as (likes + comments) / views

---

**Last Updated:** February 16, 2026
