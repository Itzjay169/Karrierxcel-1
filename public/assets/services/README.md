# Service Images — Editable Asset Folder

All 7 category visuals and 40 individual service illustrations live in this folder and are mapped dynamically via `services-images.json`.

## Folder Structure

- `categories/` — 7 category visuals (`<category-key>.svg`)
- `<category-key>/01-<slug>.svg` to `40-<slug>.svg` — 40 individual service visuals organized by category
- `services-images.json` — single source of truth mapping category keys and service slugs to public image URLs

## How to Change a Service or Category Image

### Option 1: Keep the same file name (fastest)
1. Prepare a clean `800×600` (4:3 aspect ratio) image under **250 KB** (`.svg`, `.webp`, `.jpg`, `.jpeg`, or `.png`).
2. Replace the existing file inside `public/assets/services/<category>/<nn>-<slug>.svg` keeping the exact same file name.

### Option 2: Swap to a `.webp`, `.jpg`, `.jpeg`, or `.png` file
1. Place your new image inside the matching category subfolder (for example: `public/assets/services/social-media-marketing/02-instagram-account-management.webp`).
2. Update the matching key in `public/assets/services/services-images.json`:
   ```json
   "instagram-account-management": "/assets/services/social-media-marketing/02-instagram-account-management.webp"
   ```
3. Run `npm run check:images` (which runs automatically during `prebuild`) to verify all files exist, stay under 250 KB, and use allowed extensions.

No component or TypeScript code edits are needed when replacing or updating image files.
