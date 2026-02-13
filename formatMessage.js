/**
 * Convert an array of news articles into Slack Block Kit blocks.
 * Produces a visually rich message with header, articles, and footer.
 */
function formatNewsBlocks(articles) {
    if (!articles || articles.length === 0) {
        return {
            text: 'No tech news found in the last 24 hours. Try again later! 📰',
            blocks: [
                {
                    type: 'section',
                    text: {
                        type: 'mrkdwn',
                        text: '😔 *No tech news found in the last 24 hours.*\nTry again later!',
                    },
                },
            ],
        };
    }

    const blocks = [];

    // ── Header ──────────────────────────────────────────
    blocks.push({
        type: 'header',
        text: {
            type: 'plain_text',
            text: '🚀 Latest Tech News (Last 24 Hours)',
            emoji: true,
        },
    });

    blocks.push({ type: 'divider' });

    // ── Articles ────────────────────────────────────────
    articles.forEach((article, index) => {
        const timeAgo = getTimeAgo(article.publishedAt);

        blocks.push({
            type: 'section',
            text: {
                type: 'mrkdwn',
                text: [
                    `*${index + 1}. <${article.url}|${escapeMarkdown(article.title)}>*`,
                    `${escapeMarkdown(article.description)}`,
                    `_📌 ${escapeMarkdown(article.source)}  •  🕐 ${timeAgo}_`,
                ].join('\n'),
            },
        });

        if (index < articles.length - 1) {
            blocks.push({ type: 'divider' });
        }
    });

    // ── Footer ──────────────────────────────────────────
    blocks.push({ type: 'divider' });
    blocks.push({
        type: 'context',
        elements: [
            {
                type: 'mrkdwn',
                text: `📡 Powered by NewsData.io  •  ${articles.length} article${articles.length !== 1 ? 's' : ''} found  •  Type *news* anytime for fresh headlines`,
            },
        ],
    });

    return {
        text: `🚀 ${articles.length} tech headlines for you!`,
        blocks,
    };
}

// ── Helpers ─────────────────────────────────────────────

function escapeMarkdown(text) {
    if (!text) return '';
    return text.replace(/[*_~`>]/g, (ch) => `\\${ch}`);
}

function getTimeAgo(dateStr) {
    if (!dateStr || dateStr === 'Unknown date') return 'recently';
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
}

module.exports = { formatNewsBlocks };
