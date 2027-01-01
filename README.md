# Ben & Cristalyn — Wedding Invitation Website

A wedding invitation website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**. Designed with a warm beige aesthetic, clean sans-serif typography, soft card borders, and subtle shadows.

---

## Features

- **Hero & Live Countdown**: Landscape hero photo, couple names, date and location badges, and a live countdown (Days, Hours, Minutes, Seconds).
- **Walk Down Memory Lane (Our Story)**: Alternating vertical timeline on desktop (streamlined on mobile) with photo modal lightbox.
- **The Wedding Party (10-Person Carousel)**: Segmented tab toggle for **Bridesmaids (5)** and **Groomsmen (5)** with swipeable and clickable carousel controls (touch swipe, arrows, pagination dots).
- **Logistics & Venue Info**:
  - Venue details with **1-Click Google Maps directions** and address copy button.
  - **"Add to Calendar"** button supporting **Google Calendar** web link and **.ics universal calendar file download** (for Apple Calendar & Outlook).
  - Day-of itinerary flow (Ceremony, Cocktail Hour, Dinner, Toasts, Dancing, Send-off).
  - Parking and valet instructions.
- **Hotel Block**: Accommodations card with room block rate, cutoff date, shuttle details, and **1-click discount code copy** (`BENCRISTALYN27`).
- **3 Cash Funds & QR Codes**:
  - Wedding Celebration Fund
  - Honeymoon Adventure Fund
  - New Home & Future Fund
  - Interactive QR codes for Venmo / Zelle, 1-click handle copying, and mobile deep-link buttons.
- **FAQ Accordion**: Upfront answers for plus-ones (strictly named guests), children policy (adults-only), dress code, and parking.
- **Strict Guest List RSVP System**:
  - Auto-complete search against the invited guest list (`guestsData.js`).
  - One person can search and add any invited guests by name, then remove anyone added by mistake.
  - Individual attendance status (Attending / Declining) for each selected guest.
  - Dietary restrictions selector and custom note field.
  - Celebration confetti burst on submission.
  - RSVP submissions go to the **Google Sheets Webhook**.

---

## Project Structure

```text
wedding-site/
├── index.html                 # Entry HTML with Google Fonts
├── wrangler.jsonc             # Cloudflare Workers static-assets deploy config
├── package.json               # Dependencies and build scripts
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Custom warm-beige palette & luxury styling
├── vite.config.js             # Vite configuration
├── src/
│   ├── main.jsx               # React DOM entry point
│   ├── App.jsx                # Main page layout
│   ├── index.css              # Tailwind imports & custom glassmorphism styles
│   ├── data/
│   │   ├── weddingConfig.js   # ⭐️ All wedding content, dates, party, & funds
│   │   └── guestsData.js      # ⭐️ Guest list for strict RSVP search & verification
│   └── components/
│       ├── Navbar.jsx         # Sticky glass navigation & mobile menu
│       ├── Hero.jsx           # Hero section with couple photo & RSVP button
│       ├── Countdown.jsx      # Live countdown timer
│       ├── OurStory.jsx       # Vertical timeline
│       ├── PhotoModal.jsx     # Lightbox modal for enlarged photos
│       ├── WeddingParty.jsx   # 10-person bridal party carousel with tabs
│       ├── Logistics.jsx      # Venue, calendar sync, & schedule flow
│       ├── Registry.jsx       # 3 Cash funds, QR codes, & deep links
│       ├── FAQ.jsx            # Accordion FAQ
│       ├── RSVP.jsx           # Guest search, multi-guest RSVP, & submission
│       └── Footer.jsx         # Sign-off & back-to-top
```

---

## Quick Start (Local Development)

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

3. **Build for production**:
   ```bash
   npm run build
   ```

---

## How to Customize

### 1. Wedding Details & Content
Open `src/data/weddingConfig.js` to change:
- Couple names, wedding date, countdown target date
- Venue name, address, Google Maps URL
- Story milestones (dates, photos, descriptions)
- Wedding party members (photos, roles, blurbs)
- Hotel block name, group code, rate, booking URL
- Cash fund Venmo handles, Zelle emails, and QR code links
- FAQ questions and answers

### 2. Guest List
Open `src/data/guestsData.js` to add invited guests. Each entry is one person:
```javascript
{
  id: "guest-jane-smith",
  name: "Jane Smith",
  chineseName: "",
  side: "Ben"
}
```
If a guest has Chinese characters, put them in `chineseName`. Search matches the English/pinyin name and the characters, including partial character input. Relationship notes are not shown.

---

## Deploying to Cloudflare Workers

Cloudflare Workers Builds is connected to `besaliu/wedding-site` on `main`:
- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Root directory**: `/`

`wrangler.jsonc` names the Worker `wedding-site`, serves the Vite build from `./dist`, and uses single-page-application fallback for client-side routes. `workers_dev` is enabled so the site is reachable on its `workers.dev` URL. The custom domains `benandcristalyn.bond` and `www.benandcristalyn.bond` are declared as Worker custom domains so deploys keep them attached. An empty `previews` block is included so Cloudflare branch builds can run `npx wrangler preview`.

A push to `main` builds and deploys automatically. To deploy from a machine that is already logged in to Cloudflare:
```bash
npm run build
npx wrangler deploy
```

---

## Managing RSVPs

RSVP submissions are posted to the Google Sheets webhook configured in `src/data/weddingConfig.js`.

### Google Sheets Webhook
If you want submissions to instantly append rows directly into a Google Sheet in real-time:
1. Open a new Google Sheet.
2. Go to **Extensions** &rarr; **Apps Script**.
3. Paste the following script:
   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([
       new Date(),
       data.guest_name,
       data.party_members,
       data.attendance,
       data.dietary_restrictions,
       data.notes
     ]);
     return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```
4. Click **Deploy** &rarr; **New deployment** &rarr; Select type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the generated Web App URL and paste it into `googleSheetWebhookUrl` inside `src/data/weddingConfig.js`:
   ```javascript
   rsvp: {
     googleSheetWebhookUrl: "https://script.google.com/macros/s/.../exec",
     ...
   }
   ```
