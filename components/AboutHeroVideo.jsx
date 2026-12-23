'use client';

// About-page brand video. Browsers block autoplay WITH sound, so the video
// starts muted (which lets it autoplay + loop); a sound on/off toggle lets the
// visitor turn audio on. Sound is controlled through the YouTube IFrame Player
// API (enablejsapi=1) so no native YouTube controls are shown.

import { useEffect, useRef, useState } from 'react';

const VIDEO_ID = '3kgYEMIWdig';
const SRC =
    `https://www.youtube.com/embed/${VIDEO_ID}` +
    `?enablejsapi=1&autoplay=1&mute=1&controls=0&loop=1&playlist=${VIDEO_ID}` +
    `&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`;

function IconVolumeOff({ size = 20 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
    );
}

function IconVolumeOn({ size = 20 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
    );
}

export default function AboutHeroVideo() {
    const playerRef = useRef(null);
    const [muted, setMuted] = useState(true);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;

        function createPlayer() {
            if (cancelled || !window.YT || !window.YT.Player) return;
            playerRef.current = new window.YT.Player('about-hero-video', {
                events: {
                    onReady: (e) => {
                        // Keep it muted so autoplay is allowed, then start.
                        e.target.mute();
                        const playPromise = e.target.playVideo();
                        if (playPromise && typeof playPromise.catch === 'function') {
                            playPromise.catch(() => {});
                        }
                        if (!cancelled) setReady(true);
                    },
                },
            });
        }

        if (window.YT && window.YT.Player) {
            createPlayer();
        } else {
            const prev = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                if (typeof prev === 'function') prev();
                createPlayer();
            };
            if (!document.getElementById('yt-iframe-api')) {
                const tag = document.createElement('script');
                tag.id = 'yt-iframe-api';
                tag.src = 'https://www.youtube.com/iframe_api';
                document.body.appendChild(tag);
            }
        }

        return () => {
            cancelled = true;
            try {
                playerRef.current?.destroy?.();
            } catch {
                /* no-op */
            }
        };
    }, []);

    const toggleSound = () => {
        const p = playerRef.current;
        if (!p || !p.unMute) return;
        if (muted) {
            p.unMute();
            p.setVolume(100);
            setMuted(false);
        } else {
            p.mute();
            setMuted(true);
        }
    };

    return (
        <div style={{ position: 'relative', width: '100%', lineHeight: 0 }}>
            {/* 16:9 responsive frame — matches the video so there are no black
                letterbox bars on narrow (mobile) screens. */}
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    background: '#000',
                }}
            >
                <iframe
                    id="about-hero-video"
                    src={SRC}
                    title="Anytime Plumbing 365 — meet the team"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        border: 0,
                    }}
                />
            </div>
            <button
                type="button"
                onClick={toggleSound}
                disabled={!ready}
                aria-pressed={!muted}
                aria-label={muted ? 'Turn video sound on' : 'Turn video sound off'}
                style={{
                    position: 'absolute',
                    bottom: '14px',
                    right: '14px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 14px',
                    border: 'none',
                    borderRadius: '999px',
                    background: 'rgba(0, 0, 0, 0.65)',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 600,
                    fontFamily: 'inherit',
                    lineHeight: 1,
                    cursor: ready ? 'pointer' : 'default',
                    opacity: ready ? 1 : 0.6,
                    transition: 'background 0.2s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                }}
            >
                {muted ? <IconVolumeOff size={18} /> : <IconVolumeOn size={18} />}
                <span>{muted ? 'Tap for sound' : 'Sound on'}</span>
            </button>
        </div>
    );
}
