# Eman Collection Offline MVP

## What works in this first offline version
- Responsive UI for mobile and laptop browsers
- Local IndexedDB database (Dexie)
- Product entry and catalogue search
- Ladies, Gents and Kids category options
- Four price levels: purchase, dealer, wholesale, retail
- Units: Piece, Meter, Thaan, Suit
- Customer entry
- Barcode lookup using USB/Bluetooth scanners that type barcode text
- JSON backup export
- English/Urdu language toggle for the shell

## Critical offline behavior
This version saves data in the browser's IndexedDB on the device being used. It does not need internet for product/customer entry after the app has been installed/loaded. Data does NOT automatically appear on another phone or laptop. Browser storage can be cleared or lost if the device is reset; export backups regularly.

To use offline after first load, deploy over HTTPS and add a service worker/PWA caching in the next release. This starter currently demonstrates local database storage but is not yet a fully installable offline PWA.

## Run locally
Requires Node.js 20+:
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Next development steps
1. PWA service worker and install prompt
2. Barcode generation (Code 128) and label printing
3. Stock movement transactions and unit conversion rules
4. Purchases and supplier accounts
5. Sales, returns and customer ledger
6. Party consignment stock and settlements
7. Payments, expenses and double-entry accounting
8. Multi-device synchronization with conflict handling
9. Staff roles, branch access and audit log
10. Customer online portal and reports

## Multi-device note
The user selected offline. True offline use across multiple devices requires local storage on each device plus a sync server when internet is available. That synchronization layer is not included in this MVP; it must be designed and tested before relying on shared stock/accounts across devices.

## Build Android APK using GitHub Actions (mobile-friendly)
1. Upload this project folder's contents to a new GitHub repository (not the ZIP file itself).
2. Open the repository's **Actions** tab and select **Build Eman Collection Android APK**.
3. Tap **Run workflow**. Wait for the run to finish successfully.
4. Open that run, scroll to **Artifacts**, and download `eman-collection-debug-apk`.
5. Extract the downloaded artifact ZIP and install `app-debug.apk` on your Android phone. Android may ask you to allow installs from your browser/files app.

This creates a debug APK for personal testing, not a Play Store release. The current app is still an MVP: product/customer records are local to this device; purchase/sales/accounting/party-stock modules are not implemented yet.
