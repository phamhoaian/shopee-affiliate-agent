---
name: new-post
description: >
  Start the full affiliate post creation workflow. Collects a Shopee product URL and target
  platforms, then delegates to the content-specialist agent which fetches product data,
  generates platform-native captions, and saves each post to the database as pending_review.
  Usage: /new-post [shopee-url]
---

# New Affiliate Post

Kick off the end-to-end affiliate post workflow: URL → fetch product → generate content → save to DB.

## Steps

1. **Get the URL**
   - If a Shopee URL was passed as an argument to this command, use it directly.
   - Otherwise, ask the user:
     > "Paste the Shopee product URL (shopee.vn or shp.ee short link):"

2. **Get the platforms** (optional)
   - Ask: "Which platforms? (facebook / instagram / tiktok — press Enter for all three)"
   - If the user presses Enter or says "all", default to `[facebook, instagram, tiktok]`.

3. **Delegate to content-specialist**
   - Invoke `@content-specialist` with the following prompt:

     ```
     URL: <url>

     PLATFORMS: [<platforms>]
     VARIANTS: 1
     ```

   - The agent handles everything from here: fetch product data, generate posts, run quality gates, save to the database, and print confirmation IDs.

## Notes

- To skip the platform question and target one platform only, the user can type `/new-post <url> facebook`.
- If the backend is not running, the agent will still display the generated content and show a warning with the startup command.
- Posts are saved as `pending_review` — approve them at `http://localhost:5173`.
