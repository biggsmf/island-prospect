# AIM LeadFlow — Demo v0.1

A mobile-first, offline-capable demonstration of a small-business enquiry and follow-up workflow.

## What works
- Fictional sample enquiries on first launch.
- Add, edit, delete and search enquiries.
- Pipeline stages: New, Contacted, Qualified, Proposal sent, Won and Lost.
- Follow-up queue with overdue, due-today and upcoming groups.
- Acknowledgement message draft that can be copied for manual review.
- JSON backup and restore; CSV export.
- Local IndexedDB storage and service-worker app-shell caching.
- XCD, USD, CAD, GBP and EUR estimated-value labels.

## Important boundaries
This is a demonstration, not a connected production automation. It does not send messages, connect to WhatsApp, access a CRM, process payments or synchronize between devices. Sample records are fictional. Data remains in the browser profile on the device where it is entered. Export a backup before clearing browser data.

The acknowledgement tool only creates a draft. A person must review it and send it through the business's approved channel.

## Run on Android
1. Extract the project folder.
2. In Termux, enter the leadflow-demo directory.
3. Run: python -m http.server 8000 --bind 127.0.0.1
4. Open Chrome at http://127.0.0.1:8000
5. Use the browser menu to install/add to home screen after the app has loaded.

A secure localhost or HTTPS origin is required for service workers and reliable PWA installation. Opening index.html directly as a file is not recommended.

## Tests
With Node.js installed, run: npm test

The core tests cover normalization, validation, filtering, pipeline summaries, HTML escaping, acknowledgement drafting, CSV escaping and follow-up grouping.

## Next production steps
Before a live customer pilot, add business workspace settings, a customer-approved data-retention policy, an audit trail, robust import validation, role-based access if multiple staff use the same workspace, monitoring and a verified messaging integration. Confirm API eligibility, consent and message charges before proposing any live WhatsApp workflow.