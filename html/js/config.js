/* ═══════════════════════════════════════════════════════════════
   LWK LOADING SCREEN — CONFIGURATION
   Edit everything here. No other file needs touching for normal setup.
═══════════════════════════════════════════════════════════════ */
window.LWK_CONFIG = {

    /* ─── Branding ─────────────────────────────────────────────── */
    server: {
        name:     'LWK DEVELOPMENT',          // big title, top-left
        tagline:  'INNOVATION.',  // small line under the title
        logo:     'img/logo.png',          // shown above the title (leave '' to hide)
        showLogo: true,                   // set true once you drop a logo in html/img/
    },

    /* ─── Background slideshow ─────────────────────────────────────
       Images cross-fade in the background. Drop .jpg files in
       html/img/bg/ and list them here. Leave the array empty for a
       plain black background.                                        */
    background: {
        images: [
            'img/bg/1.png',
            'img/bg/2.png',
            // 'img/bg/3.jpg',
        ],
        interval: 9000,   // ms between image changes
        ken_burns: true,  // slow zoom/pan effect
    },

    /* ─── Music player ─────────────────────────────────────────────
       Tracks play in order. Drop .mp3 files in html/audio/ and point
       to them, or use direct https URLs.                             */
    music: {
        enabled:       true,
        autoplay:      true,
        defaultVolume: 0.40,   // 0.0 – 1.0
        shuffle:       false,
        tracks: [
            { title: 'God\'s Country',  artist: 'Travis Scott', src: 'audio/travis.mp3' },
            // { title: 'Track Two',  artist: 'Artist', src: 'audio/track2.mp3' },
        ],
    },

    /* ─── Rotating tips (bottom centre) ────────────────────────────*/
    tips: {
        interval: 6000,
        list: [
            'Press F1 to open your phone.',
            'New to the city? Read the rules below before you spawn.',
            'Hold ALT to interact with nearby objects and players.',
            'Use /report in-game to reach a member of staff.',
            'Keep your character in-character at all times.',
            'Taxes are collected automatically — keep your balance covered.',
        ],
    },

    /* ─── Social / quick links (top-right icon buttons) ────────────*/
    socials: [
        { type: 'discord', label: 'Discord', url: 'https://discord.gg/99EuV7rzSp' },
        { type: 'website', label: 'Website', url: 'https://yourserver.com' },
        { type: 'store',   label: 'Store',   url: 'https://store.yourserver.com' },
    ],

    /* ─── Info cards (right column) ────────────────────────────────
       Each card has a section title and a list of rows. Great for
       rules, staff, keybinds or "what's new".                        */
    cards: [
        {
            title: 'SERVER RULES',
            type: 'list',
            rows: [
                'No RDM / VDM — value your life.',
                'Stay in character while connected.',
                'No metagaming or stream-sniping.',
                'Respect staff decisions in tickets.',
                'Have fun and tell a good story.',
            ],
        },
        {
            title: 'KEYBINDS',
            type: 'keys',
            rows: [
                { key: 'F1',  desc: 'Phone' },
                { key: 'F2',  desc: 'Inventory' },
                { key: 'F5',  desc: 'Job menu' },
                { key: 'ALT', desc: 'Interact' },
                { key: 'X',   desc: 'Hands up' },
            ],
        },
    ],

    /* ─── Footer status line ───────────────────────────────────────*/
    footer: {
        status: 'CONNECTING TO THE CITY',
        version: 'v1.0.0',
    },
};
