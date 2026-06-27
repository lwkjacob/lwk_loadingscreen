Put your loading-screen music here as .mp3 (or .ogg) files, then list them
in js/config.js -> music.tracks, e.g.:

    music: {
        tracks: [
            { title: 'Night Drive', artist: 'LWK', src: 'audio/nightdrive.mp3' },
        ],
    }

Notes:
- Tracks play in order (or shuffled if music.shuffle = true) and loop.
- Browser autoplay may stay muted until the first key/click; the player
  retries automatically on the first input, so music starts shortly after.
- Keep bitrate modest (~128-192kbps) to avoid bloating the screen.
