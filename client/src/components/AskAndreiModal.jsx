import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { soundEngine } from '../utils/soundEngine';

const PRESET_PROMPTS = [
    {
        id: 'summary',
        label: 'Summarize Andrei in 20s',
        question: 'Summarize Andrei Dilag in 20 seconds for a technical recruiter, including his top GitHub systems.',
        fallback:
            'Andrei Dilag is an IT Faculty Teacher at STI College Fairview (teaching Advanced Database & Network Technology 2) and a Full-Stack & Mobile Engineer in Quezon City (UTC+8). Across 9+ shipped systems—including Evalo (OpenCV OMR), Tactiq Business Suite, AniVerse (1080p HLS + mobile), StarWashPH, Pager’s Coffee Offline POS, and a Godot 4 3D RPG—he pairs database rigor with rapid production delivery.'
    },
    {
        id: 'tagalog',
        label: 'Sino si Andrei? (Tagalog)',
        question: 'Sino si Andrei Dilag at ano ang mga nagawa niyang system sa GitHub at experience? Sagutin sa Tagalog.',
        fallback:
            'Si Andrei Dilag ay isang IT Faculty Teacher sa STI College Fairview (Advanced Database & Network Technology 2) at Full-Stack / Mobile Engineer sa Quezon City. Ilan sa mga ginawa niya sa GitHub ay ang Evalo (AI exam at OpenCV OMR), Tactiq Business Suite, AniVerse, StarWashPH, Pager’s Coffee Offline POS & KDS, Lantern & Leaf (Godot 4 3D RPG), at Codefest Relief Distribution Android app.'
    },
    {
        id: 'github',
        label: 'Latest GitHub builds?',
        question: 'What are Andrei’s newest projects on GitHub like Pager’s Coffee House, Lantern & Leaf, and SmartApply?',
        fallback:
            'Recent GitHub builds include Pager’s Coffee House (offline-first Dexie.js Touch POS + Pusher real-time KDS + Neon/Prisma BOM ledger), Lantern & Leaf (a cozy 3D Action-Adventure & Apothecary RPG built in Godot 4 GDScript), SmartApply MV3 (Chrome Manifest V3 + Gemini AI screening resolver), and Capacitor 9 iOS/Android builds for AniVerse.'
    },
    {
        id: 'teaching',
        label: 'What does he teach at STI?',
        question: 'What courses and topics does Andrei teach at STI College Fairview?',
        fallback:
            'At STI College Fairview (Aug 2025 – Present), Andrei teaches collegiate Advanced Database Systems and Network Technology 2—guiding BSIT students through relational schema normalization, B-Tree query indexing, transaction isolation, network routing/switching topologies, and full-stack capstone engineering.'
    },
    {
        id: 'why-hire',
        label: 'Why hire Andrei?',
        question: 'Why should an engineering team hire Andrei Dilag?',
        fallback:
            '1. Proven under pressure: Back-to-back Codefest Regional & Local Champion (6-hour mobile sprint) & 32-Hour National Finalist.\n2. Full-spectrum builder: Ships Next.js/Prisma/FastAPI/Spring Boot SaaS, offline-first POS, Android/Kotlin & Capacitor apps, Chrome MV3 extensions, and Godot 4 3D systems.\n3. Clear communicator: Active IT Faculty instructor who elevates engineering teams.'
    }
];

function isFilipinoQuery(q) {
    return /\b(sino|ano|saan|paano|bakit|kailan|magkano|ilang|ilan|pwede|puwede|marunong|gagawa|gawa|turo|nagtuturo|trabaho|proyekto|kasanayan|karera|kumuha|makipag|tulungan|kamusta|kumusta|tagalog|filipino|ba|siya|niya|naman|po|yung|ung|mga|ng|sa)\b/i.test(
        q
    );
}

function localFallbackAnswer(raw) {
    const q = raw.toLowerCase();
    const tl = isFilipinoQuery(q);

    if (q.includes('pager') || q.includes('coffee') || q.includes('pos') || q.includes('kds') || q.includes('dexie')) {
        return tl
            ? 'Ang Pager’s Coffee House (github.com/YtterStick/pagers-coffee) ay full-stack café POS at dual-station KDS para sa isang café sa Lagro, Quezon City—may Dexie.js offline-first checkout, Pusher real-time barista tickets, BOM milk-swap stock deduction, at Neon PostgreSQL + Prisma.'
            : 'Pager’s Coffee House (github.com/YtterStick/pagers-coffee) is an offline-first Next.js + Prisma + Neon PostgreSQL café POS & management system featuring Dexie.js IndexedDB queueing, zero-polling Pusher KDS, BOM inventory deductions, PH SC/PWD tax math, and a 05:00 AM PHT shift cutoff.';
    }
    if (q.includes('game') || q.includes('godot') || q.includes('lantern') || q.includes('cozy') || q.includes('apothecary') || q.includes('gdscript')) {
        return tl
            ? 'Ang Lantern & Leaf (github.com/YtterStick/cozy-game) ay isang Cozy 3D Action-Adventure at Apothecary RPG na ginawa ni Andrei sa Godot 4 (GDScript) na may 3D cauldron brewing, Grimoire symptom diagnosis, overnight shop sales, at Crystal Cavern boss delving.'
            : 'Lantern & Leaf — Moonlit Apothecary (github.com/YtterStick/cozy-game) is a Cozy 3D Action-Adventure & RPG built in Godot 4 (GDScript) featuring 3D cauldron herb brewing, Grimoire visitor symptom diagnosis, overnight shop counter sales, and Crystal Cavern boss combat.';
    }
    if (q.includes('smartapply') || q.includes('indeed') || q.includes('extension') || q.includes('chrome') || q.includes('manifest')) {
        return tl
            ? 'Ang SmartApply MV3 (github.com/YtterStick/Indeed-Smart-Apply) ay Chrome Manifest V3 extension na may JSON candidate profile dictionary, salary/keyword filter, single-dispatch tab lock, at Google Gemini AI screening field resolver.'
            : 'SmartApply MV3 (github.com/YtterStick/Indeed-Smart-Apply) is a Chrome Manifest V3 workflow extension featuring JSON candidate dictionaries, smart salary/keyword filters, single-dispatch tab locking, and Google Gemini AI screening question resolution.';
    }
    if (q.includes('distribution') || q.includes('relief') || q.includes('android') || q.includes('kotlin') || q.includes('mobile')) {
        return tl
            ? 'Gumagawa rin si Andrei ng Android at cross-platform mobile apps gamit ang Java 17+, Kotlin, Material 3, Flutter, at Capacitor 9—kabilang ang Codefest Relief Distribution System at mobile builds ng AniVerse.'
            : 'Andrei builds mobile apps with Java 17+, Kotlin, Android Studio (Material 3), Flutter, and Capacitor 9—including his Codefest Relief Distribution System (github.com/YtterStick/distribution-system-codefest) and AniVerse iOS/Android builds.';
    }
    if (q.includes('evalo') || q.includes('omr') || q.includes('cheat') || q.includes('opencv') || q.includes('exam') || q.includes('quiz')) {
        return tl
            ? 'Ang Evalo (evalo-edu.vercel.app) ay AI assessment platform gamit ang Next.js 14, FastAPI, PostgreSQL, at OpenCV—may 3-strike fullscreen anti-cheat proctoring, printable 4-anchor PDF bubble sheets, at automatic OpenCV OMR grading.'
            : 'Evalo (evalo-edu.vercel.app | github.com/YtterStick/Long-Quiz) pairs Next.js 14 with Python FastAPI + OpenCV to deliver 3-strike anti-cheat proctoring, printable 4-anchor PDF bubble sheets, 6-digit Student ID decoding, and automated OMR grading.';
    }
    if (q.includes('tactiq') || q.includes('business-suite') || q.includes('saas') || q.includes('crm') || q.includes('invoice') || q.includes('kanban') || q.includes('gantt')) {
        return tl
            ? 'Ang Tactiq / Business Suite (tactiq-web.onrender.com | github.com/YtterStick/business-suite) ay multi-tenant Next.js 16, React 19, Prisma, at Neon PostgreSQL OS na may Kanban/Gantt projects, CRM deal-to-invoice automation, timesheets, at client portals.'
            : 'Tactiq / Business Suite (tactiq-web.onrender.com | github.com/YtterStick/business-suite) is a multi-tenant Next.js 16 + React 19 + Prisma + PostgreSQL OS uniting Kanban/Gantt workspaces, CRM deal-to-project-to-invoice automation, Approvals Central, and isolated client portals.';
    }
    if (q.includes('starwash') || q.includes('laundry') || q.includes('spring')) {
        return tl
            ? 'Ang StarWashPH (starwashph.com) ay multi-branch laundry logistics platform sa Java Spring Boot, MongoDB, at React na nakabawas ng 40% sa manual admin work.'
            : 'StarWashPH (starwashph.com | github.com/YtterStick/thesis) is a Java Spring Boot, MongoDB, and React multi-branch laundry logistics platform that reduced manual administrative friction by 40%.';
    }
    if (q.includes('aniverse') || q.includes('anime') || q.includes('cloudflare') || q.includes('vidstack')) {
        return tl
            ? 'Ang AniVerse (anime-verse-ytter.pages.dev | github.com/YtterStick/AnimeVerse) ay React 19 + TypeScript anime streaming app na may 1080p HLS SUB/DUB switching, Supabase watch-history sync, at Capacitor 9 Android/iOS builds.'
            : 'AniVerse (anime-verse-ytter.pages.dev | github.com/YtterStick/AnimeVerse) is a React 19 + TypeScript + Express streaming app on Cloudflare Pages with Vidstack 1080p HLS SUB/DUB playback, Jikan + AniList failover, Supabase sync, and Capacitor 9 iOS/Android builds.';
    }
    if (q.includes('sti') || q.includes('teach') || q.includes('faculty') || q.includes('turo') || q.includes('network') || q.includes('database')) {
        return tl
            ? 'Sa STI College Fairview (Agosto 2025 – ngayon), nagtuturo si Andrei ng Advanced Database Systems at Network Technology 2—mula SQL indexing at normalization hanggang networking at capstone systems.'
            : PRESET_PROMPTS[3].fallback;
    }
    if (q.includes('git') || q.includes('repo')) {
        return tl ? PRESET_PROMPTS[1].fallback : PRESET_PROMPTS[2].fallback;
    }

    return tl
        ? `${PRESET_PROMPTS[1].fallback}\n\nPara sa proyekto o role, mag-email sa andreidilag12@gmail.com.`
        : `${PRESET_PROMPTS[0].fallback}\n\nFor custom project details or role discussions, email andreidilag12@gmail.com directly.`;
}

const AskAndreiModal = ({ open, onClose, onOpenInquiry }) => {
    const [activePrompt, setActivePrompt] = useState(PRESET_PROMPTS[0].label);
    const [fullAnswer, setFullAnswer] = useState(PRESET_PROMPTS[0].fallback);
    const [typed, setTyped] = useState('');
    const [loading, setLoading] = useState(false);
    const [modeTag, setModeTag] = useState('READY · EN / TAGALOG');
    const [input, setInput] = useState('');
    const timerRef = useRef(null);
    const abortRef = useRef(null);

    useEffect(() => {
        if (!open || loading) return;
        clearInterval(timerRef.current);
        let idx = 0;
        setTyped('');
        timerRef.current = setInterval(() => {
            idx += 2;
            if (idx >= fullAnswer.length) {
                setTyped(fullAnswer);
                clearInterval(timerRef.current);
            } else {
                setTyped(fullAnswer.slice(0, idx));
            }
        }, 12);

        return () => clearInterval(timerRef.current);
    }, [open, fullAnswer, loading]);

    useEffect(() => {
        if (!open) {
            abortRef.current?.abort();
            setLoading(false);
        }
    }, [open]);

    if (!open || typeof document === 'undefined') return null;

    const queryAi = async (displayLabel, questionText, fallbackText) => {
        abortRef.current?.abort();
        const ctrl = new AbortController();
        abortRef.current = ctrl;

        clearInterval(timerRef.current);
        setActivePrompt(displayLabel);
        setLoading(true);
        setTyped('');
        setModeTag('QUERYING GEMINI AI...');

        try {
            const res = await fetch('/api/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: questionText }),
                signal: ctrl.signal
            });

            if (res.ok) {
                const data = await res.json();
                if (data?.answer) {
                    setModeTag(`GEMINI AI (${(data.model || 'FLASH').replace('gemini-', '').toUpperCase()}) · EN / TL`);
                    setFullAnswer(data.answer);
                    setLoading(false);
                    return;
                }
            }
        } catch (err) {
            if (err?.name === 'AbortError') return;
        }

        setModeTag('LOCAL BILINGUAL ENGINE · EN / TL');
        setFullAnswer(fallbackText || localFallbackAnswer(questionText));
        setLoading(false);
    };

    const askPreset = (p) => {
        soundEngine.playClick();
        queryAi(p.label, p.question, p.fallback);
    };

    const handleCustomSubmit = (e) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed || loading) return;
        soundEngine.playClick();
        setInput('');
        queryAi(trimmed, trimmed, null);
    };

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Ask about Andrei"
            className="fixed inset-0 z-[360] flex items-end sm:items-center justify-center p-0 sm:p-8 bg-black/90 overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl bg-[#111111] text-[#ededed] border-t sm:border border-white/15 p-5 sm:p-8 max-h-[92dvh] overflow-y-auto sm:my-auto"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 mb-4 sm:mb-5">
                    <div className="min-w-0">
                        <span className="cryst-label block truncate">ANDREI.SYS — Live Recruiter Q&amp;A</span>
                        <span className="cryst-label dim text-[11px] block truncate">{modeTag}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            soundEngine.playClick();
                            onClose();
                        }}
                        className="cryst-label shrink-0 cursor-pointer py-1 px-2 hover:opacity-70"
                    >
                        Close ✕
                    </button>
                </div>

                {/* Preset prompt chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {PRESET_PROMPTS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            onMouseEnter={() => soundEngine.playHover()}
                            onClick={() => askPreset(p)}
                            className={`ask-chip ${activePrompt === p.label ? 'active' : ''}`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>

                {/* Streaming Terminal Output */}
                <div className="bg-[#0a0a0a] border border-white/15 p-4 sm:p-5 min-h-[165px] flex flex-col justify-between">
                    <div>
                        <p className="cryst-label dim mb-2">&gt; {activePrompt}</p>
                        {loading ? (
                            <p className="cryst-label text-white/75 animate-pulse py-2">
                                Computing response (English / Tagalog / Taglish)...
                            </p>
                        ) : (
                            <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-line text-[#ededed]">
                                {typed}
                                {typed.length < fullAnswer.length && (
                                    <span className="inline-block w-2 h-4 bg-white ml-1 align-middle animate-pulse" />
                                )}
                            </p>
                        )}
                    </div>

                    {!loading && typed.length < fullAnswer.length && (
                        <button
                            type="button"
                            onClick={() => {
                                clearInterval(timerRef.current);
                                setTyped(fullAnswer);
                            }}
                            className="self-end cryst-label dim hover:text-white mt-3 cursor-pointer"
                        >
                            Skip typing ⇥
                        </button>
                    )}
                </div>

                {/* Custom Question Input (English / Tagalog / Taglish) */}
                <form onSubmit={handleCustomSubmit} className="mt-4 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask in English, Tagalog, or Taglish..."
                        className="flex-1 min-w-0 bg-[#0a0a0a] border border-white/20 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder-[#6e6e6e] focus:outline-none focus:border-white"
                    />
                    <button type="submit" disabled={loading} className="pill-btn text-sm whitespace-nowrap disabled:opacity-50">
                        {loading ? '...' : 'Ask ↵'}
                    </button>
                </form>

                <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <span className="cryst-label dim">Supports English, Tagalog &amp; Taglish questions</span>
                    <button
                        type="button"
                        onClick={() => {
                            soundEngine.playClick();
                            onClose();
                            onOpenInquiry?.();
                        }}
                        className="cryst-label underline cursor-pointer hover:opacity-75"
                    >
                        Send direct message instead →
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default AskAndreiModal;
