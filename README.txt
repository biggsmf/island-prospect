# Island Prospect — Antigua & Barbuda PWA Sales Directory

Android-first, offline-capable prospect directory and lightweight sales CRM.

## Included in this starter release
- 53 starter prospect records across Antigua, Barbuda and island-wide organisations.
- Search and filters by island, category, status and priority.
- Call, WhatsApp, email and website shortcuts when details are present.
- Add/edit prospects, update sales status, notes, next action and follow-up date.
- IndexedDB local persistence; records remain after refresh and offline use after first load.
- CSV export and JSON backup/restore.
- PWA manifest, SVG icon and service worker.

## Run on Android
A PWA needs HTTPS or localhost for installation/service workers. Easiest options:
1. Upload the extracted folder to a static HTTPS host you control (for example GitHub Pages or another static host).
2. Open the hosted `index.html` in Chrome on Android.
3. Chrome menu → **Install app** or **Add to Home screen**.
4. Open once while online so the app shell and seed directory cache.

You can also test locally with a simple static server. Opening `index.html` directly as a `file://` page will not enable service-worker installation.

## Data quality
Starter contacts are transcribed from public directories and business listings. A record's `verification` field indicates the level of checking. Directory presence is not proof that a number or email remains current. Confirm before travelling or sending bulk outreach. Some records intentionally have no phone/email where a reliable public contact was not found.

## Sources used
- AntiguaNice directory: https://www.antiguanice.com/directory
- Dadli Directory: https://dadlidirectory.com/
- Jolly Harbour Marina directory: https://www.jollyharbourmarina.com/directory/
- Antigua & Barbuda Yachting & Marine Association A–Z directory: https://abyma.ag/a-z-directory/
- Antigua Hotels & Tourist Association member directory: https://members.antiguahotels.org/membership/member-directory/
- Discover 365 Antigua & Barbuda 2026 directory: https://embed-rech-01.dialog.cm/luxurylocationsantigua/docs/discover_365_antigua_barbuda_2026

## Privacy and limitations
- Data is stored locally in the browser on this device. It is not synced to another phone.
- Use **Backup JSON** regularly and keep a copy somewhere safe.
- This app does not send messages automatically or scrape private personal information.
- No owner/manager identity is inferred. Only business-facing public contact routes are included.
