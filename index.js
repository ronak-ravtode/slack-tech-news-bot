require('dotenv').config();

const { App } = require('@slack/bolt');
const express = require('express');
const { fetchNews } = require('./news');
const { formatNewsBlocks } = require('./formatMessage');

// ── Validate required env vars ───────────────────────
const requiredEnv = ['SLACK_BOT_TOKEN', 'SLACK_APP_TOKEN', 'NEWSDATA_API_KEY'];
const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length) {
    console.error(`\n❌  Missing environment variables: ${missing.join(', ')}`);
    console.error('   Copy .env.example → .env and fill in your tokens.\n');
    process.exit(1);
}

// ── Slack Bolt App (Socket Mode) ─────────────────────
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true,
});

// ── Listen for "news" keyword ────────────────────────
app.message(/\bnews\b/i, async ({ message, say }) => {
    try {
        // Send a "loading" message first
        const loading = await say({
            text: '🔍 Fetching the latest tech news for you…',
            blocks: [
                {
                    type: 'section',
                    text: {
                        type: 'mrkdwn',
                        text: '🔍 *Fetching the latest tech news for you…*  Please wait a moment.',
                    },
                },
            ],
        });

        // Fetch news
        const articles = await fetchNews();
        const formatted = formatNewsBlocks(articles);

        // Update the loading message with actual news
        await app.client.chat.update({
            token: process.env.SLACK_BOT_TOKEN,
            channel: message.channel,
            ts: loading.ts,
            text: formatted.text,
            blocks: formatted.blocks,
        });
    } catch (error) {
        console.error('Error handling news request:', error);
        await say('⚠️ Something went wrong fetching the news. Please try again in a moment.');
    }
});

// ── Health-check HTTP server for Render ──────────────
const PORT = process.env.PORT || 3000;
const server = express();

server.get('/', (_req, res) => {
    res.json({ status: 'ok', bot: 'slack-tech-news-bot', uptime: process.uptime() });
});

server.get('/health', (_req, res) => {
    res.json({ status: 'healthy' });
});

// ── Start everything ─────────────────────────────────
(async () => {
    await app.start();
    server.listen(PORT, () => {
        console.log('');
        console.log('⚡  Slack Tech News Bot is running!');
        console.log(`🌐  Health-check server on port ${PORT}`);
        console.log('💬  Type "news" in any channel where the bot is invited.');
        console.log('');
    });
})();
