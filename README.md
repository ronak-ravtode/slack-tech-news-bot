# 🚀 Slack Tech News Bot

Type **`news`** in any Slack channel and get the latest tech headlines from the past 24 hours — formatted with rich Slack blocks.

![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![Slack](https://img.shields.io/badge/Slack-Bolt_SDK-4A154B) ![Render](https://img.shields.io/badge/Hosted_on-Render-46E3B7)

---

## ⚡ Quick Start

### 1. Create a Slack App

1. Go to **[api.slack.com/apps](https://api.slack.com/apps)** → click **Create New App** → **From scratch**
2. Name it (e.g. `Tech News Bot`) and pick your workspace

### 2. Enable Socket Mode

1. In your app settings → **Settings** → **Socket Mode** → **Enable**
2. Generate an **App-Level Token** with scope `connections:write`
3. Copy the token (starts with `xapp-`) — you'll need it later

### 3. Add Bot Permissions

Go to **OAuth & Permissions** → **Bot Token Scopes** and add:

| Scope | Purpose |
|---|---|
| `chat:write` | Send messages |
| `channels:history` | Read messages in public channels |
| `groups:history` | Read messages in private channels |
| `im:history` | Read direct messages |
| `mpim:history` | Read group DMs |

### 4. Subscribe to Events

Go to **Event Subscriptions** → enable → under **Subscribe to Bot Events** add:

- `message.channels`
- `message.groups`
- `message.im`
- `message.mpim`

### 5. Install the App

Go to **Install App** → **Install to Workspace** → Authorize.  
Copy the **Bot User OAuth Token** (starts with `xoxb-`).

### 6. Get a NewsData.io API Key

1. Sign up free at **[newsdata.io](https://newsdata.io)**
2. Copy your API key from the dashboard

### 7. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and paste your three tokens:

```
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_APP_TOKEN=xapp-your-app-level-token
NEWSDATA_API_KEY=your-newsdata-api-key
```

### 8. Run Locally

```bash
npm install
npm start
```

You should see:
```
⚡  Slack Tech News Bot is running!
🌐  Health-check server on port 3000
💬  Type "news" in any channel where the bot is invited.
```

### 9. Invite the Bot

In Slack, go to any channel → type `/invite @Tech News Bot` → then type **`news`**.

---

## 🌐 Deploy to Render

1. Push this project to a **GitHub repo**
2. Go to **[render.com](https://render.com)** → **New** → **Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: `Node`
5. Add **environment variables** in Render dashboard:
   - `SLACK_BOT_TOKEN`
   - `SLACK_APP_TOKEN`
   - `NEWSDATA_API_KEY`
6. Click **Deploy** — Render will assign a URL and keep the bot running 24/7

---

## 📁 Project Structure

```
├── index.js           # Main bot + health-check server
├── news.js            # NewsData.io API integration
├── formatMessage.js   # Slack Block Kit message formatter
├── package.json
├── .env.example       # Environment variable template
├── .gitignore
└── README.md
```
