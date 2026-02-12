# 💘 Valentine (No Firebase) — Netlify Functions + Blob

Features:
- Personalized link generator
- “No” button runs away
- Fireworks on “Yes”
- Tracking of open/yes/no via Netlify Functions + Blob Storage
- Dashboard polls for updates (every 2s)

## Deploy

1. **GitHub**
   - Create a repo (e.g., `valentine-page`)
   - Upload all files and folders in this directory
2. **Netlify**
   - Go to https://app.netlify.com
   - Add new site → **Import an existing project**
   - Choose GitHub → select your repo
   - Build command: *(leave empty)*
   - Publish directory: `/`
   - Functions directory is auto-picked from `netlify.toml`
3. **Run**
   - Open your site URL (e.g., `https://<name>.netlify.app`)
   - Use `index.html` to generate a link
   - Share the Valentine link
   - Use `dashboard.html?t=<token>` to monitor

### Notes
- Uses Netlify Blob Storage (no external DB needed).
- Do not store sensitive info. This is a fun demo.
