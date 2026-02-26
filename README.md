# Enhanced Help Dialog

Enhanced help dialog system for Next.js dashboard task management, with real-time Telegram notifications to Samantha (AI assistant).

## Features

- **Help Dialog**: Modal appears when user clicks Help button; user can enter detailed help request
- **Text Input**: Textarea with 500-character limit and character counter
- **Database**: Stores detailed help text in `help_note` field
- **Real-time Notification**: Sends Telegram message to Samantha with task title, help text, link, and timestamp

## Quick Start

```bash
cd dashboard
npm install
cp .env.example .env.local
# Edit .env.local with your TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
npm run dev
```

Open http://localhost:3000 to see the demo.

## Telegram Setup

1. Create a bot via [@BotFather](https://t.me/BotFather)
2. Get your chat ID (e.g., forward a message to @userinfobot)
3. Add to `.env.local`:
   ```
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   DASHBOARD_URL=https://jamesrodriguez.dev/dashboard
   ```

If Telegram is not configured, help requests still work; the notification is skipped gracefully.

## Integration into Existing Project

To add this to an existing dashboard:

1. Copy `components/dashboard/HelpRequestDialog.js` and `JamesTasks_with_archive.js`
2. Copy `app/api/notify-samantha/route.js`
3. Ensure your tasks API supports PATCH with `id`, `needs_help`, and `help_note`
4. Wire `lib/db.js` to your database (or remove and use your existing tasks API)

## Notification Format

```
🚨 HELP REQUESTED

Task: "research water heaters"
Request: "Need help finding reputable plumbers in Hurst, TX area for water heater replacement"

Link: https://jamesrodriguez.dev/dashboard?task=123
Time: 2/26/2026, 12:25 PM CST
```

## File Structure

```
dashboard/
├── components/dashboard/
│   ├── HelpRequestDialog.js    # Modal for help request input
│   └── JamesTasks_with_archive.js
├── app/
│   ├── api/
│   │   ├── notify-samantha/route.js
│   │   └── tasks/route.js
│   ├── layout.js
│   ├── page.js
│   └── globals.css
└── lib/
    └── db.js                   # Replace with your DB client
```
