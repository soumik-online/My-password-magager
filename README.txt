MY PASSWORD MANAGER | V1.5 prototype
==================================
Files: index.html (user interface), server.mjs (API/SQLite), admin.html (owner interface), report.mjs (XLSX report generator), Account-Report-Template.xlsx (blank reference), .env.example.

LOCAL SETUP
1. Install Node.js 22.16+ (node:sqlite is used). No npm packages required.
2. Extract all files into the SAME folder. Copy .env.example to .env.
3. Set ADMIN_PASSWORD to a unique 16+ character secret. Set BREVO_API_KEY and MAIL_FROM (a verified Brevo sender). Set OTP_SECRET to a random secret (node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"). Keep .env and data/ private; do NOT upload either to GitHub.
4. Run: node --env-file=.env server.mjs
5. Open http://localhost:3000/ and http://localhost:3000/admin.html.
6. For real deployment, use Node hosting with a persistent volume for DATA_DIR and HTTPS. Set APP_ORIGIN to the exact public HTTPS origin, with no trailing slash. GitHub Pages cannot run the backend. Open the Node-hosted site, not a local HTML file. Do not run two server instances against this prototype's database.

GOOGLE DRIVE
Enable Drive API in Google Cloud, create an OAuth Web client and configure consent screen/test users. Register exact authorized redirect URLs (e.g. http://localhost:3000/ and https://your-domain.example/ ; add /index.html only if using that URL). Put the public client ID in GOOGLE_CLIENT_ID, never a client secret in HTML. Restart server. On the login screen choose Google account & Drive; the user must consent, then register/login using the matching email, OTP and master password. Google account selection is not an alternative backend identity proof: email OTP is used for verified registration. Settings automatically displays quota after successful authorization and unlock. Token is held only in memory, so after expiration/refresh you must authorize again. Gmail/Drive/Photos share the same quota. Drive backup and media upload are manual and encrypted. No automatic Google Password Manager sync.

ACCOUNT / PRIVACY
Registration requires a six-character minimum master password and an actual emailed OTP. Use a much longer unique password for safety; 6-character passwords are weak. The server gets a domain-separated password-derived login proof and salted hash, and an encrypted vault. It does not receive the master password, PIN or plaintext stored passwords through the ordinary API. Each session accesses its own vault only; owner API lists account metadata and events only. A malicious/compromised server or web origin could serve modified JavaScript and capture secrets; this is NOT audited or production-ready. Private media has a separate password; media blobs are browser-local unless manually uploaded encrypted to Drive. Biometrics rely on browser WebAuthn PRF support and OS-selected device verification. They cannot force fingerprint vs face separately. PIN/biometric unlock requires a valid online session and works on the configured device; session expires after 30 days. A deleted online account loses server access, but cannot remotely erase other browsers or Drive copies. Old backups remain until separately deleted. The former V1.4 local accounts are not automatically treated as verified accounts; registration offers import when the same local encrypted vault exists and original password works. Back up before migration. Browser storage origin changes mean older local files may not be found.

RECOVERY
Enter registered email, receive OTP, verify and set new master password. Keep old encrypted data using existing local PIN or old master password; if recovering with PIN, leave new PIN empty to preserve that PIN. Otherwise a new PIN is required. If neither key is available, an explicitly confirmed empty-vault reset is possible; old encrypted data and media keys will be inaccessible without backup. Owner can send recovery OTP, not see or choose a user's password. Recovery revokes existing server sessions and re-enrollment of device biometrics is required. Separate private-media password remains unchanged unless the user explicitly resets the vault. Use a secure backup; there is no universal master key.

OWNER & EXCEL
Sign into /admin.html using the environment owner password. Account listing, audit events, send recovery OTP, and delete account. A report is regenerated in DATA_DIR/accounts-report.xlsx after relevant database changes. The owner can download a fresh copy anytime. Account-Report-Template.xlsx is only a blank reference. An open desktop Excel workbook will not refresh or modify the live database by itself. Direct Excel edits cannot authorize account deletion. Owner console is the authenticated control interface. The report contains emails and activity, not passwords, PINs or media. Do not publish report or database.

AUTOFILL
An ordinary HTML page, PWA, or PWABuilder APK cannot act as a system Android password autofill provider. A separate native Android app with AutofillService and platform signing/verification is required, and browser extension for desktop. This package does not include those components or claim this feature works. The prior manual save/share/import/export/favicon functions remain.

TESTING
Node syntax checks plus local API integration tests with mocked Brevo: two accounts, unauthenticated/admin denial, cross-account isolation, version conflict, OTP recovery, revocation, deletion, XLSX report. Real Brevo delivery, Google consent/quota, Android biometric/Autofill and production deployment are unverified. Treat this package as a development prototype and test with dummy data before real credentials. Keep backend, email service, HTTPS, rate limits, backups and security review in place before public use.
