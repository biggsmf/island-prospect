# Island Prospect v0.2 — Antigua & Barbuda PWA Sales Directory

Android-first, offline-capable prospect directory and lightweight sales CRM.

## Directory
- 55 starter prospect records across Antigua, Barbuda and island-wide organisations.
- Search and filter by island, category, sales status, priority and follow-up date.
- Sort by name, priority, island or follow-up date.
- Call, WhatsApp, email and website shortcuts when details are present.

## Sales CRM
- Add, edit and delete prospects; update sales pipeline status.
- Record next action, follow-up date, priority, pitch and verification notes.
- Dashboard counts for total prospects, new leads, active opportunities, customers, due follow-ups, overdue follow-ups, logged activities and negotiating leads.
- Per-prospect activity history for calls, WhatsApp, email, visits, meetings, demos, quotes, follow-ups and notes.
- Activity entries record date and outcome/details; the most recent activity is shown on the prospect card.

## Data, backup and offline use
- IndexedDB local persistence. Existing v0.1 records are retained; missing activity and follow-up fields are added when records load.
- CSV export includes follow-up dates and activity history.
- JSON backup/restore includes activity history (backup version 2).
- PWA manifest, SVG icon and versioned service-worker cache.
- Records remain on this device and do not automatically sync to another phone. Export JSON backups regularly.

## Install on Android
1. Open the hosted app in Chrome while online.
2. Install the app or add it to the home screen.
3. Launch it once while online so the app shell and seed directory are cached.
4. After the first successful load, test offline by enabling airplane mode and reopening the app.

## Data quality
Starter contacts are transcribed from public directories and business listings. A record's verification field indicates the level of checking. Directory presence is not proof that a number or email remains current. Confirm details before travelling or sending bulk outreach. Some records intentionally have no phone/email where a reliable public contact was not found.

## Sources
- AntiguaNice directory: https://www.antiguanice.com/directory
- Dadli Directory: https://dadlidirectory.com/
- Jolly Harbour Marina directory: https://www.jollyharbourmarina.com/directory/
- Antigua & Barbuda Yachting & Marine Association A–Z directory: https://abyma.ag/a-z-directory/
- Antigua Hotels & Tourist Association member directory: https://members.antiguahotels.org/membership/member-directory/
- Discover 365 Antigua & Barbuda 2026 directory: https://embed-rech-01.dialog.cm/luxurylocationsantigua/docs/discover_365_antigua_barbuda_2026

## Privacy and limitations
- All prospect records and activity notes are stored locally in the browser on this device.
- No cloud sync, automatic messaging or private-person scraping is implemented.
- Public business contact routes are provided; no owner or manager identity is inferred.
