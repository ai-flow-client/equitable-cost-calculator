# The Equitable Cost Calculator

A data-backed affordability website for **legislators**, **journalists**, and **nonprofits**.

Live calculator built on real cost-of-living data from MIT, USDA, KFF, CMS, HHS-ACF, Experian, ValuePenguin, and BLS — wired into **Notion** (data + snapshot logging) and **Google Calendar** (consultation scheduling with auto-generated Google Meet links).

---

## ✨ Features

- **Realistic family compositions** — 11 quick-start presets including single parents with 1, 2, 3, 4, or 5 kids; multigenerational; and any custom configuration up to 6 adults and 8 kids.
- **Age-segmented child costs** — every child individually costed by age (infant through teen, 0–17), per USDA Expenditures on Children by Families.
- **Full transportation modeling** — car payments, state-specific auto insurance, fuel/maintenance, and a dedicated driving-teen surcharge.
- **Debt service inputs** — student loans, credit cards, other.
- **Live Notion integration** — fetches the latest dataset on every visit; optional snapshot-logging endpoint.
- **Booking flow** — built-in scheduler that creates real Google Calendar events with Google Meet conferencing and email invitations.
- **Print-friendly methodology page** with full source citations.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your real Notion + Google credentials

# 3. Run locally
npm run dev
# → http://localhost:3000

# 4. Build for production
npm run build
npm start
```

---

## 🔑 Setting up Notion

1. Go to **https://www.notion.so/my-integrations** and click **+ New integration**
2. Name it `Equitable Cost Calculator`, give it read access to your workspace
3. Copy the **Internal Integration Secret** → set as `NOTION_API_KEY`
4. Open your **Cost of Living Insights Database** in Notion
5. Click **`...`** (top right) → **Add connections** → select your integration
6. The database ID is the 32-character string in the URL:
   `https://notion.so/{workspace}/{DATABASE_ID}?v=...` → set as `NOTION_DATABASE_ID`

The current production database ID is: `a8c0623d-e742-41f2-a9a4-a2f014e9e337`

### Optional: Snapshot logging

Create a second Notion database with these properties to log calculation snapshots automatically:

| Property | Type |
|---|---|
| Name | Title |
| State | Rich text |
| Adults | Number |
| Kids Count | Number |
| Kids Ages | Rich text |
| Gross Income Needed | Number |
| Monthly Total | Number |
| Audience | Select |
| Created | Date |

Set its ID as `NOTION_SNAPSHOT_DATABASE_ID` and the `/api/snapshot` endpoint will auto-log entries.

---

## 📅 Setting up Google Calendar

1. Go to **https://console.cloud.google.com** and create a project
2. Enable the **Google Calendar API**
3. **IAM & Admin** → **Service Accounts** → **Create Service Account**
4. Name it `ecc-calendar-bot`, grant role: `Editor` (or scope-down to Calendar)
5. Open the service account → **Keys** → **Add Key** → **Create new key** → JSON
6. Open the downloaded JSON. You'll need:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY` (keep the `\n` escapes intact)
7. Open the calendar you want events created on (e.g. Google Calendar → settings → your calendar)
8. Under **Share with specific people**, add the service account email with **Make changes to events** permission
9. Set `GOOGLE_CALENDAR_ID` to your calendar's ID (the email-style address shown in calendar settings, or `primary`)

---

## 🌐 Deploying

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set all environment variables in the Vercel dashboard. The `GOOGLE_PRIVATE_KEY` should be pasted **with** the `\n` characters intact (don't paste actual newlines).

### Netlify

```bash
netlify deploy --prod
```

Use the same environment variable setup. Netlify works out of the box with the included Next.js app.

### Self-hosted

```bash
npm run build
npm start
# → listens on $PORT (default 3000)
```

---

## 🧱 Architecture

```
src/
├── pages/
│   ├── index.js              ← Landing page + calculator
│   ├── methodology.js        ← Sources & calculation explainer
│   ├── audiences.js          ← Legislator / journalist / nonprofit
│   ├── _app.js
│   └── api/
│       ├── insights.js       ← GET → live Notion data
│       ├── schedule.js       ← GET → available slots; POST → book
│       └── snapshot.js       ← POST → log calc to Notion
├── components/
│   ├── Calculator.js         ← Main interactive component
│   └── BookingModal.js       ← Google Calendar booking flow
├── lib/
│   ├── data.js               ← All state + child + healthcare data
│   ├── calculate.js          ← Pure calculation engine
│   ├── notion.js             ← Notion client wrapper
│   └── calendar.js           ← Google Calendar client wrapper
└── styles/
    └── globals.css
```

---

## 📊 Data Sources

| Source | What we use it for | Last refreshed |
|---|---|---|
| MIT Living Wage Institute | State cost-of-living indices | Feb 2026 |
| USDA Expenditures on Children by Families | Per-child age-stratified costs | 2025 dollars |
| USDA Thrifty / Low-Cost Food Plan | Adult food baseline | Jan 2025 |
| Experian Q4 2025 Auto Finance Report | Average car payments | Q4 2025 |
| ValuePenguin 2026 Auto Insurance | State auto insurance rates | 2026 |
| Peterson-KFF Health System Tracker | Medical debt, premiums | 2024–2025 |
| CMS National Health Expenditures | Per-capita health spending | 2024 |
| HHS-ACF Childcare Market Rate Survey | Childcare costs by age/state | 2024–2025 |
| BLS Consumer Expenditure Survey | Utilities, fuel, maintenance | 2024 |

All figures are public and citable. We don't invent data.

---

## 📝 License

MIT — use it, fork it, embed it, white-label it. Attribution welcomed but not required.

---

## 👋 Maintainer

Built by [AI_Flow OS](https://ai-flow-client.com) — civic-tech studio, Riverside County, California.

> *"Less pitch. More product."*
