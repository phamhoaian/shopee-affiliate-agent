# Shopee Affiliate Agent

Review dashboard and content toolkit for Shopee affiliate posts targeting the Vietnamese market.

## Stack

**Backend** — `backend/`
- Node.js 22 + Express, `node:sqlite` (built-in, no native deps), `cors`
- SQLite database at `backend/posts.db`

**Frontend** — `frontend/`
- React 18 + TypeScript + Vite + Tailwind CSS

## Project layout

```
backend/
  src/
    index.js          # Express server (port 3001)
    db.js             # SQLite init + schema + transaction wrapper
    routes/posts.js   # REST API routes
    seed.js           # Seed sample posts
  posts.db            # SQLite database (auto-created on first run)

frontend/
  src/
    api/posts.ts      # Typed fetch client → localhost:3001
    types/index.ts    # Post, Stats interfaces
    components/       # PostCard, PostDetail, FilterBar, StatsBar
    App.tsx           # Root component
```

## API — `localhost:3001/api/posts`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | List posts — optional `?status=&platform=` |
| GET | `/stats` | Counts grouped by status |
| GET | `/:id` | Single post |
| POST | `/` | Create post (`product_name` + `platform` required) |
| PATCH | `/:id/approve` | Move to `approved` |
| PATCH | `/:id/reject` | Move to `rejected` |
| PATCH | `/:id/publish` | Move to `published` (must be `approved` first) |
| DELETE | `/:id` | Delete post |

### Post status flow
`pending_review` → `approved` → `published`  
`pending_review` → `rejected`

### Post fields
`id`, `product_name`, `category`, `platform`, `status`, `caption`, `hashtags`, `hook`, `script`, `notes`, `affiliate_link`, `created_at`, `updated_at`, `approved_at`, `published_at`

## Key constraints
- Posts stay in `pending_review` until a human approves via the dashboard
- No video for MVP — image + caption only
- `node:sqlite` is experimental in Node 22 — `ExperimentalWarning` on startup is expected and harmless

## Custom agents (`.claude/agents/`)

| Agent | Invoke | Purpose |
|-------|--------|---------|
| `content-specialist` | `@content-specialist` | Full post generation for Facebook, Instagram, TikTok |

## Skills (`.claude/skills/`)

| Skill | Invoke | Purpose |
|-------|--------|---------|
| `new-post` | `/new-post [url]` | **Start here** — full workflow: URL → fetch → generate → save to DB |
| `hook-writer` | `/hook-writer` | Ranked scroll-stopping opening lines per platform |
| `hashtag-strategist` | `/hashtag-strategist` | 3-tier hashtag sets (broad/niche/micro) per platform |
| `trend-adapter` | `/trend-adapter` | Wrap product in trending formats (POV, story-time, before/after, etc.) |
| `copy-variants` | `/copy-variants` | A/B variants across different psychological angles |
| `content-calendar` | `/content-calendar` | Day-by-day posting schedule aligned to Shopee sale events |

## Common commands

```bash
# Backend
cd backend
npm run dev        # start server with --watch at localhost:3001
npm run seed       # populate sample posts into posts.db

# Frontend
cd frontend
npm run dev        # Vite dev server at localhost:5173
npm run build      # tsc + vite build
```
