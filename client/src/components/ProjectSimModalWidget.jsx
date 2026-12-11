import { useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

const ANSWER_KEY = ['B', 'D', 'A', 'C', 'B'];
const OPTIONS = ['A', 'B', 'C', 'D'];

const EvaloSim = () => {
    const [tab, setTab] = useState('omr');
    const [bubbles, setBubbles] = useState(['B', 'D', 'A', 'C', 'B']);
    const [scanning, setScanning] = useState(false);
    const [scanResult, setScanResult] = useState({ graded: true, score: 5, ms: 14 });

    const [strikes, setStrikes] = useState(0);
    const [logs, setLogs] = useState(['Session initialized · Fullscreen enforced']);

    const toggleBubble = (qIdx, opt) => {
        soundEngine.playClick();
        const next = [...bubbles];
        next[qIdx] = opt;
        setBubbles(next);
        setScanResult(null);
    };

    const runOmrScan = () => {
        if (scanning) return;
        soundEngine.playClick();
        setScanning(true);
        setTimeout(() => {
            const score = bubbles.reduce((acc, b, idx) => acc + (b === ANSWER_KEY[idx] ? 1 : 0), 0);
            setScanning(false);
            setScanResult({
                graded: true,
                score,
                ms: 11 + Math.floor(Math.random() * 7)
            });
            soundEngine.playShockwave();
        }, 620);
    };

    const triggerViolation = (type) => {
        if (strikes >= 3) return;
        soundEngine.playClick();
        const next = strikes + 1;
        setStrikes(next);
        const stamp = new Date().toTimeString().slice(0, 8);
        setLogs((prev) => [
            next >= 3
                ? `[${stamp}] ${type} → STRIKE 3/3 · EXAM AUTO-SUBMITTED`
                : `[${stamp}] ${type} intercepted → Warning ${next}/3`,
            ...prev.slice(0, 3)
        ]);
    };

    const resetProctor = () => {
        soundEngine.playClick();
        setStrikes(0);
        setLogs(['Session reset · Fullscreen lock active']);
    };

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — Try Evalo’s core engines</span>
                <div className="sim-tabs">
                    <button
                        type="button"
                        className={tab === 'omr' ? 'active' : ''}
                        onClick={() => {
                            soundEngine.playClick();
                            setTab('omr');
                        }}
                    >
                        01 OpenCV OMR
                    </button>
                    <button
                        type="button"
                        className={tab === 'proctor' ? 'active' : ''}
                        onClick={() => {
                            soundEngine.playClick();
                            setTab('proctor');
                        }}
                    >
                        02 3-Strike Proctor
                    </button>
                </div>
            </div>

            {tab === 'omr' ? (
                <div className="sim-body">
                    <div className={`omr-sheet ${scanning ? 'scanning' : ''}`}>
                        <div className="omr-laser" aria-hidden="true" />
                        <div className="omr-top">
                            <span>STUDENT_ID: 2026-0148</span>
                            <span>4-ANCHOR WARP: LOCKED [⌜⌝⌞⌟]</span>
                        </div>
                        <div className="omr-rows">
                            {bubbles.map((picked, qIdx) => (
                                <div key={qIdx} className="omr-row">
                                    <span className="omr-q">Q0{qIdx + 1}</span>
                                    <div className="omr-opts">
                                        {OPTIONS.map((opt) => {
                                            const filled = picked === opt;
                                            const isRight = scanResult && ANSWER_KEY[qIdx] === opt;
                                            const isWrong = scanResult && filled && ANSWER_KEY[qIdx] !== opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    onClick={() => toggleBubble(qIdx, opt)}
                                                    className={`omr-bubble ${filled ? 'filled' : ''} ${isRight ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="sim-foot">
                        <button type="button" className="pill-btn text-xs" onClick={runOmrScan}>
                            {scanning ? 'Scanning sheet...' : 'Scan & grade OMR sheet ↗'}
                        </button>
                        <span className="sim-readout">
                            {scanResult
                                ? `SCORE: ${scanResult.score}/5 (${Math.round((scanResult.score / 5) * 100)}%) · ${scanResult.ms}ms OpenCV`
                                : 'Click any bubble to edit, then scan'}
                        </span>
                    </div>
                </div>
            ) : (
                <div className="sim-body">
                    <div className="proctor-bar">
                        <span>STATUS: {strikes >= 3 ? 'LOCKED & AUTO-SUBMITTED' : 'FULLSCREEN ACTIVE'}</span>
                        <span>STRIKES: {strikes} / 3</span>
                    </div>
                    <div className="proctor-pips">
                        {[1, 2, 3].map((n) => (
                            <span key={n} className={`proctor-pip ${strikes >= n ? 'hit' : ''}`}>
                                STRIKE 0{n}
                            </span>
                        ))}
                    </div>
                    <div className="proctor-logs">
                        {logs.map((line, i) => (
                            <p key={i}>{line}</p>
                        ))}
                    </div>
                    <div className="sim-foot">
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                disabled={strikes >= 3}
                                className="pill-btn text-xs disabled:opacity-40"
                                onClick={() => triggerViolation('ALT+TAB')}
                            >
                                Simulate Alt+Tab
                            </button>
                            <button
                                type="button"
                                disabled={strikes >= 3}
                                className="pill-btn text-xs disabled:opacity-40"
                                onClick={() => triggerViolation('ESC / BLUR')}
                            >
                                Simulate Window Blur
                            </button>
                            {strikes > 0 && (
                                <button type="button" className="cryst-label underline px-2" onClick={resetProctor}>
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const TactiqSim = () => {
    const TENANTS = [
        { id: 'acme', name: 'Acme Creative PH', rev: 148500, projects: 6 },
        { id: 'north', name: 'Northstar Ops', rev: 292000, projects: 11 }
    ];
    const [tenantIdx, setTenantIdx] = useState(0);
    const [closedDeals, setClosedDeals] = useState(0);
    const tenant = TENANTS[tenantIdx];

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — CRM Deal → Project &amp; Invoice</span>
                <div className="sim-tabs">
                    {TENANTS.map((t, idx) => (
                        <button
                            key={t.id}
                            type="button"
                            className={tenantIdx === idx ? 'active' : ''}
                            onClick={() => {
                                soundEngine.playClick();
                                setTenantIdx(idx);
                                setClosedDeals(0);
                            }}
                        >
                            {t.name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="sim-body">
                <div className="grid grid-cols-3 gap-3 text-xs font-mono border border-white/10 p-3.5 bg-black/50">
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">TENANT_ID</span>
                        <span>ws_{tenant.id}_mnl</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">BILLED (PHP)</span>
                        <span>₱{(tenant.rev + closedDeals * 24000).toLocaleString()}</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">KANBAN / GANTT</span>
                        <span>{tenant.projects + closedDeals} active</span>
                    </div>
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setClosedDeals((n) => n + 1);
                        }}
                    >
                        + Close ₱24,000 CRM deal → auto-spawn project &amp; invoice
                    </button>
                    <span className="sim-readout">
                        {closedDeals > 0
                            ? `${closedDeals} deal(s) auto-provisioned Kanban board + draft invoice`
                            : 'Switch workspaces or close a CRM deal'}
                    </span>
                </div>
            </div>
        </div>
    );
};

const AniVerseSim = () => {
    const [ep, setEp] = useState(7);
    const [audioTrack, setAudioTrack] = useState('SUB (JP + EN VTT)');
    const [ping, setPing] = useState(9);

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — 1080p HLS SUB/DUB &amp; Supabase Sync</span>
                <div className="sim-tabs">
                    {['SUB (JP + EN VTT)', 'DUB (EN HLS)'].map((track) => (
                        <button
                            key={track}
                            type="button"
                            className={audioTrack === track ? 'active' : ''}
                            onClick={() => {
                                soundEngine.playClick();
                                setAudioTrack(track);
                            }}
                        >
                            {track}
                        </button>
                    ))}
                </div>
            </div>
            <div className="sim-body">
                <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 p-3.5 bg-black/50 text-xs font-mono">
                    <span>VIDSTACK 1080P · {audioTrack}</span>
                    <span>EP {String(ep).padStart(2, '0')} / 13 · {ping}ms EDGE</span>
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setEp((e) => (e >= 13 ? 1 : e + 1));
                            setPing(7 + Math.floor(Math.random() * 6));
                        }}
                    >
                        Sync next episode to Supabase →
                    </button>
                    <span className="sim-readout">Jikan + AniList failover · Web &amp; Capacitor 9</span>
                </div>
            </div>
        </div>
    );
};

const StarWashSim = () => {
    const STAGES = ['01 Received (Fairview)', '02 Wash & Sanitise', '03 Dry & Fold', '04 Ready for Pickup ✓'];
    const [step, setStep] = useState(1);

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — Multi-branch batch dispatch</span>
                <span className="sim-readout">BATCH #SW-4092</span>
            </div>
            <div className="sim-body">
                <div className="proctor-pips">
                    {STAGES.map((label, idx) => (
                        <span key={label} className={`proctor-pip ${idx <= step ? 'hit' : ''}`}>
                            {label}
                        </span>
                    ))}
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setStep((s) => (s + 1) % STAGES.length);
                        }}
                    >
                        Advance batch status →
                    </button>
                    <span className="sim-readout">Customer portal + branch dashboard updated live</span>
                </div>
            </div>
        </div>
    );
};

const PagersCoffeeSim = () => {
    const [offline, setOffline] = useState(false);
    const [scPwd, setScPwd] = useState(false);
    const [tickets, setTickets] = useState(2);

    const gross = 155;
    const finalPrice = scPwd ? +(gross / 1.12 * 0.8).toFixed(2) : gross;

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — Offline POS &amp; Pusher KDS</span>
                <div className="sim-tabs">
                    <button
                        type="button"
                        className={!offline ? 'active' : ''}
                        onClick={() => {
                            soundEngine.playClick();
                            setOffline(false);
                        }}
                    >
                        Neon Online
                    </button>
                    <button
                        type="button"
                        className={offline ? 'active' : ''}
                        onClick={() => {
                            soundEngine.playClick();
                            setOffline(true);
                        }}
                    >
                        Dexie Offline
                    </button>
                    <button
                        type="button"
                        className={scPwd ? 'active' : ''}
                        onClick={() => {
                            soundEngine.playClick();
                            setScPwd((v) => !v);
                        }}
                    >
                        SC/PWD 20%
                    </button>
                </div>
            </div>
            <div className="sim-body">
                <div className="grid grid-cols-3 gap-3 text-xs font-mono border border-white/10 p-3.5 bg-black/50">
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">SPANISH LATTE (OAT)</span>
                        <span>₱{finalPrice.toFixed(2)} {scPwd ? '(VAT-EX)' : ''}</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">BARISTA KDS</span>
                        <span>{tickets} live tickets</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">STORAGE MODE</span>
                        <span>{offline ? 'IndexedDB UUID' : 'Pusher + Neon'}</span>
                    </div>
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setTickets((t) => t + 1);
                        }}
                    >
                        + Ring order &amp; deduct Oat Milk BOM →
                    </button>
                    <span className="sim-readout">
                        {offline ? 'Queued in Dexie.js · Auto-syncs on reconnect' : 'Zero-polling Pusher event dispatched'}
                    </span>
                </div>
            </div>
        </div>
    );
};

const LanternLeafSim = () => {
    const RECIPES = [
        { name: 'Emberroot + Sunleaf', potion: 'Ember Fury Elixir', effect: '+50% Spell DMG · Cures Cold Shivers' },
        { name: 'Moonpetal + Mistleaf', potion: 'Mist Step Draught', effect: '+35% Move Speed & 2× Mana Regen' },
        { name: ' Dewbell + Honeycap', potion: 'Calm & Dream Tonic', effect: 'Restores 100 HP · +45 Gold at Counter' }
    ];
    const [idx, setIdx] = useState(0);
    const [gold, setGold] = useState(240);
    const active = RECIPES[idx];

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — Godot 4 3D Cauldron Alchemy</span>
                <div className="sim-tabs">
                    {RECIPES.map((r, i) => (
                        <button
                            key={r.potion}
                            type="button"
                            className={idx === i ? 'active' : ''}
                            onClick={() => {
                                soundEngine.playClick();
                                setIdx(i);
                            }}
                        >
                            0{i + 1} Herb Mix
                        </button>
                    ))}
                </div>
            </div>
            <div className="sim-body">
                <div className="border border-white/10 p-3.5 bg-black/50 text-xs font-mono space-y-1">
                    <div className="flex justify-between">
                        <span className="text-[#8f8f8f]">INGREDIENTS: {active.name}</span>
                        <span>SHOP GOLD: {gold}G</span>
                    </div>
                    <div className="text-white">BREWED: {active.potion} — {active.effect}</div>
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setGold((g) => g + 45);
                        }}
                    >
                        Swirl cauldron &amp; stock shop counter (+45G) →
                    </button>
                    <span className="sim-readout">Moonhollow Ch. 1–5 GDScript state loop</span>
                </div>
            </div>
        </div>
    );
};

const CodefestDistSim = () => {
    const [wave, setWave] = useState(1);
    const HUBS = [
        { hub: 'Fairview North', packs: 420 + wave * 35 },
        { hub: 'Commonwealth', packs: 310 + wave * 25 },
        { hub: 'Novaliches', packs: 275 + wave * 30 }
    ];

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — Relief hub batch scheduler</span>
                <span className="sim-readout">WAVE 0{wave} · MATERIAL 3</span>
            </div>
            <div className="sim-body">
                <div className="grid grid-cols-3 gap-3 text-xs font-mono border border-white/10 p-3.5 bg-black/50">
                    {HUBS.map((h) => (
                        <div key={h.hub}>
                            <span className="block text-[#8f8f8f] text-[10px]">{h.hub.toUpperCase()}</span>
                            <span>{h.packs} packs</span>
                        </div>
                    ))}
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setWave((w) => (w >= 4 ? 1 : w + 1));
                        }}
                    >
                        Allocate next relief wave →
                    </button>
                    <span className="sim-readout">0 duplicate claims · Java 17+ OOP</span>
                </div>
            </div>
        </div>
    );
};

const SmartApplySim = () => {
    const PROMPTS = [
        { q: 'Years of React & TypeScript experience?', type: 'NUMBER', ans: '3 (Resolved via Profile JSON)' },
        { q: 'Willing to work in Metro Manila (UTC+8)?', type: 'RADIO', ans: 'Yes (Resolved via Gemini Schema)' },
        { q: 'Experience with SQL & Backend APIs?', type: 'SELECT', ans: 'Advanced — FastAPI & Spring Boot' }
    ];
    const [step, setStep] = useState(0);
    const cur = PROMPTS[step];

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — MV3 Gemini field resolver</span>
                <span className="sim-readout">MUTEX: SINGLE-TAB LOCKED</span>
            </div>
            <div className="sim-body">
                <div className="border border-white/10 p-3.5 bg-black/50 text-xs font-mono space-y-1.5">
                    <div className="text-[#8f8f8f]">INPUT TYPE [{cur.type}]: "{cur.q}"</div>
                    <div className="text-white">→ AUTO-FILLED: {cur.ans}</div>
                </div>
                <div className="sim-foot">
                    <button
                        type="button"
                        className="pill-btn text-xs"
                        onClick={() => {
                            soundEngine.playClick();
                            setStep((s) => (s + 1) % PROMPTS.length);
                        }}
                    >
                        Resolve next screening prompt →
                    </button>
                    <span className="sim-readout">Manifest V3 + local offline test harness</span>
                </div>
            </div>
        </div>
    );
};

const PayrollSim = () => {
    const [otHours, setOtHours] = useState(4);
    const basePay = 32000;
    const otPay = otHours * 265;
    const deductions = 3420;
    const netPay = basePay + otPay - deductions;

    return (
        <div className="sim-box">
            <div className="sim-head">
                <span className="cryst-label">Interactive sandbox — TNA to net-pay engine</span>
                <div className="sim-tabs">
                    {[0, 4, 8, 12].map((h) => (
                        <button
                            key={h}
                            type="button"
                            className={otHours === h ? 'active' : ''}
                            onClick={() => {
                                soundEngine.playClick();
                                setOtHours(h);
                            }}
                        >
                            +{h}h OT
                        </button>
                    ))}
                </div>
            </div>
            <div className="sim-body">
                <div className="grid grid-cols-3 gap-3 text-xs font-mono border border-white/10 p-3.5 bg-black/50">
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">GROSS + OT</span>
                        <span>₱{(basePay + otPay).toLocaleString()}</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">TAX &amp; STATUTORY</span>
                        <span>-₱{deductions.toLocaleString()}</span>
                    </div>
                    <div>
                        <span className="block text-[#8f8f8f] text-[10px]">VERIFIED NET PAY</span>
                        <span>₱{netPay.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProjectSimModalWidget = ({ project }) => {
    if (!project) return null;
    if (project._id === '1') return <EvaloSim />;
    if (project._id === '2') return <TactiqSim />;
    if (project._id === '3') return <AniVerseSim />;
    if (project._id === '4') return <StarWashSim />;
    if (project._id === '5') return <PagersCoffeeSim />;
    if (project._id === '6') return <LanternLeafSim />;
    if (project._id === '7') return <CodefestDistSim />;
    if (project._id === '8') return <SmartApplySim />;
    return <PayrollSim />;
};

export default ProjectSimModalWidget;
