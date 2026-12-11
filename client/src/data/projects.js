export const projectsData = [
    {
        _id: '1',
        title: 'Evalo',
        subtitle: 'Assessment & Student Review Portal with AI, Printable 4-Anchor OMR & Anti-Cheat Proctoring',
        category: 'AI EDTECH',
        featured: true,
        valueProp: 'AI-powered exam platform with 3-strike anti-cheat proctoring, printable PDF bubble sheets, and automated OpenCV OMR grading.',
        highlight: 'Automated OMR & 3-Strike Lock',
        description: 'An end-to-end digital assessment platform combining strict anti-cheat proctoring, GenAI or manual exam authoring, printable 4-anchor PDF bubble sheets, and automated OpenCV OMR grading on a 100% free cloud tier.',
        caseStudy: {
            problem: 'Educators struggled with widespread online exam cheating, time-consuming manual quiz creation, and slow paper bubble-sheet grading.',
            solution: 'Built a full-stack Next.js 14 + async FastAPI platform with 3-strike fullscreen anti-cheat proctoring, GenAI/manual authoring, printable PDF bubble sheets, and OpenCV OMR scanning.',
            impact: 'Automated quiz generation, 6-digit Student ID decoding, and OMR bubble-sheet grading while enforcing 3-strike proctoring and A–Z Excel gradebook exports.'
        },
        metrics: [
            { label: 'GRADING', value: 'OpenCV 4-Anchor OMR' },
            { label: 'PROCTORING', value: '3-Strike Lock' },
            { label: 'ROLES (RBAC)', value: 'Admin · Teacher · Student' },
            { label: 'EXPORTS', value: 'PDF Sheets & Excel' }
        ],
        keyFeatures: [
            {
                title: 'Exam Creation (GenAI + Manual Builder)',
                desc: 'Construct 1–50 item exams automatically using Generative AI or custom manual authoring with public/private cloning across sections.'
            },
            {
                title: 'High-Security 3-Strike Anti-Cheat Proctoring',
                desc: 'Enforces fullscreen lock on launch, intercepting Alt+Tab, Esc, and window blur events with instant warnings and auto-submission on strike 3.'
            },
            {
                title: 'Printable PDF Bubble Sheet & OpenCV Scanner',
                desc: 'Generates PDF bubble sheets with 4 corner alignment anchors and a 6-digit Student ID grid, then perspective-warps camera photos to grade automatically.'
            },
            {
                title: '3-Tier RBAC, CSV Rosters & Gradebook Export',
                desc: 'Supports Super Admin, Teacher, and Student dashboards with CSV roster import, forced first-login password reset, and sorted Excel score exports.'
            }
        ],
        techStack: ['Next.js 14', 'Python FastAPI', 'OpenCV OMR', 'PostgreSQL', 'GenAI / LLMs', 'Tailwind CSS', 'Google Drive API'],
        image: '/evalo-actual-ui.png',
        githubLink: 'https://github.com/YtterStick/Long-Quiz',
        liveLink: 'https://evalo-edu.vercel.app/'
    },
    {
        _id: '2',
        title: 'Tactiq',
        subtitle: 'Multi-Tenant Enterprise Business Suite for Projects, Kanban/Gantt, CRM & Finance',
        category: 'MULTI-TENANT SAAS',
        featured: true,
        valueProp: 'Multi-tenant Next.js 16 & React 19 business OS unifying Kanban/Gantt project workspaces, CRM pipelines, approvals, and invoicing.',
        highlight: 'Projects, CRM & Finance OS',
        description: 'An integrated multi-tenant business operating system built with Next.js 16 Turbopack, React 19, TypeScript, Prisma, and Neon PostgreSQL—unifying Projects, CRM, and Finance with cross-module automations.',
        caseStudy: {
            problem: 'Growing service businesses and agencies lose visibility and billable hours juggling disconnected project trackers, CRM pipelines, timesheets, and invoicing tools.',
            solution: 'Built a multi-tenant Next.js + Prisma + PostgreSQL platform featuring Kanban/Gantt workspaces, live timesheet stopwatches, Approvals Central, and automated deal-to-project-to-invoice triggers.',
            impact: 'Consolidated isolated client portals, Kanban/Gantt delivery, CRM deals, expense approvals, and PHP/Asia-Manila invoicing inside one RBAC-governed workspace.'
        },
        metrics: [
            { label: 'PROJECTS', value: 'List · Kanban · Gantt' },
            { label: 'ARCHITECTURE', value: 'Next.js 16 + Prisma' },
            { label: 'AUTOMATION', value: 'Deal → Project → Invoice' },
            { label: 'GOVERNANCE', value: 'RBAC & Approvals Hub' }
        ],
        keyFeatures: [
            {
                title: 'Kanban, Gantt & Task Slide-Over Workspaces',
                desc: 'Per-organization project workspaces with drag-and-drop Kanban boards, predecessor/successor Gantt timelines, subtasks, and @mention activity drawers.'
            },
            {
                title: 'Cross-Module CRM to Finance Automation',
                desc: 'Closing a deal in the visual CRM pipeline automatically provisions delivery projects and draft invoices with itemized tax calculations.'
            },
            {
                title: 'Timesheets & Approvals Central',
                desc: 'Live billable stopwatch timers, weekly timesheet grids, and centralized bulk approval/rejection workflows for expenses and milestone deliverables.'
            },
            {
                title: 'Isolated Client Portals & Audit Trails',
                desc: 'Dedicated client portals with Asia/Manila (PHP) defaults, RBAC reopen locks, and immutable action logs.'
            }
        ],
        techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'Neon PostgreSQL', 'Tailwind CSS'],
        image: '/images/tactiq.png',
        githubLink: 'https://github.com/YtterStick/business-suite',
        liveLink: 'https://tactiq-web.onrender.com/'
    },
    {
        _id: '3',
        title: 'AniVerse',
        subtitle: '1080p HLS Anime Streaming App with SUB/DUB Switching, Supabase Sync & Mobile Builds',
        category: 'EDGE & MOBILE STREAMING',
        featured: true,
        valueProp: 'Full-featured React 19 & TypeScript anime streaming platform on Cloudflare Pages with 1080p HLS SUB/DUB playback, Supabase sync, and Capacitor iOS/Android builds.',
        highlight: '1080p HLS SUB/DUB & Cross-Device Sync',
        description: 'A decoupled React 19 + Node.js/Express + Cloudflare streaming platform featuring Vidstack 1080p HLS playback, one-click English SUB/DUB switching, Jikan + AniList GraphQL failover, Supabase watch-history sync, and Capacitor 9 mobile builds.',
        caseStudy: {
            problem: 'Many streaming portals suffer from wrong-season title mismatches, 403 CDN stalls, rate-limited metadata outages, and lost episode progress across devices.',
            solution: 'Engineered a multi-factor MALSync title resolver, resilient HTTP 206 streaming reverse proxy, Jikan-to-AniList GraphQL failover, Vidstack player, and Supabase Google OAuth sync.',
            impact: 'Delivered stutter-free 1080p HLS SUB/DUB playback on Cloudflare Pages plus native Capacitor 9 Android & iOS mobile builds with cross-device Continue Watching.'
        },
        metrics: [
            { label: 'PLAYBACK', value: '1080p HLS SUB & DUB' },
            { label: 'FAILOVER', value: 'Jikan + AniList GraphQL' },
            { label: 'CLOUD SYNC', value: 'Supabase OAuth + Guest' },
            { label: 'PLATFORMS', value: 'Web · Android · iOS' }
        ],
        keyFeatures: [
            {
                title: 'Multi-Factor Title & Season Resolution',
                desc: 'Scores Romaji/English titles, synonyms, season numbers, and release years with MALSync to eliminate movie or sequel mismatches.'
            },
            {
                title: 'Vidstack 1080p Player & Resilient CDN Proxy',
                desc: 'One-click SUB/DUB switching, WEBVTT subtitles, HTTP 206 Range seeking, and automated upstream Referer/Origin header rotation.'
            },
            {
                title: 'Supabase Hybrid Sync & Capacitor Mobile Builds',
                desc: 'Instant guest playback or Google/Email login for cross-device Continue Watching, packaged for web edge and Capacitor 9 iOS/Android.'
            }
        ],
        techStack: ['React 19', 'TypeScript', 'Node.js / Express', 'Supabase', 'Vidstack HLS', 'Cloudflare Pages', 'Capacitor 9'],
        image: '/images/aniverse.png',
        githubLink: 'https://github.com/YtterStick/AnimeVerse',
        liveLink: 'https://anime-verse-ytter.pages.dev/'
    },
    {
        _id: '4',
        title: 'StarWashPH',
        subtitle: 'Enterprise Laundry Logistics & Multi-Site Operations Platform',
        category: 'ENTERPRISE LOGISTICS',
        featured: false,
        valueProp: 'Full-stack Spring Boot, MongoDB & React operations platform cutting multi-branch laundry admin overhead by 40%.',
        highlight: '40% Less Admin Friction',
        description: 'A full-stack Spring Boot, MongoDB, and React platform unifying multi-branch laundry logistics, customer self-service order tracking, and real-time executive reporting.',
        caseStudy: {
            problem: 'Multi-branch laundry operations relied on fragmented spreadsheets and manual status updates, causing order delays and high administrative overhead.',
            solution: 'Architected a centralized Spring Boot + MongoDB backend with a React Vite self-service portal, automated branch dispatch, and RBAC admin dashboards.',
            impact: 'Reduced manual administrative friction by 40%, streamlined branch dispatch, and unified real-time order tracking across multiple branches.'
        },
        metrics: [
            { label: 'ADMIN FRICTION', value: '40% Reduction' },
            { label: 'OPERATIONS', value: 'Multi-Branch Sync' },
            { label: 'ARCHITECTURE', value: 'Spring Boot + React' },
            { label: 'DATABASE', value: 'MongoDB Scaled' }
        ],
        keyFeatures: [
            {
                title: 'Multi-Site Logistics Tracking',
                desc: 'Real-time monitoring of laundry batch lifecycle across multiple branch locations with automated status updates.'
            },
            {
                title: 'Customer Self-Service Portal',
                desc: 'Intuitive order placement, pickup scheduling, and SMS/email notifications for seamless customer communication.'
            },
            {
                title: 'Enterprise Admin Dashboard',
                desc: 'Comprehensive revenue reporting, staff role-based access control, and operational telemetry.'
            }
        ],
        techStack: ['Spring Boot', 'Java', 'React Vite', 'Tailwind CSS', 'MongoDB'],
        image: '/starwash.jpg',
        githubLink: 'https://github.com/YtterStick/thesis',
        liveLink: 'https://www.starwashph.com/'
    },
    {
        _id: '5',
        title: 'Pager’s Coffee House',
        subtitle: 'Offline-First Touch POS, Dual-Station Pusher KDS, BOM Inventory & Café Ordering System',
        category: 'POS & REALTIME SAAS',
        featured: false,
        valueProp: 'Offline-first Next.js & Neon PostgreSQL café POS with Dexie IndexedDB queueing, zero-polling Pusher KDS, and BOM stock hydration.',
        highlight: 'Offline-First POS & Zero-Polling KDS',
        description: 'A full-stack café operations system built for late-night 9AM–3AM service in Lagro, Quezon City—combining a Dexie.js offline-first touch POS, Pusher real-time dual-station KDS, recipe BOM stock deduction, PH SC/PWD tax math, and 05:00 AM PHT shift reconciliation.',
        caseStudy: {
            problem: 'Late-night cafés face Wi-Fi drops at the counter, delayed kitchen/barista tickets, inaccurate milk-swap ingredient deductions, and midnight-to-3AM shift cutoff confusion.',
            solution: 'Engineered an offline-first Dexie.js POS syncing UUID-idempotent orders to Next.js + Prisma + Neon PostgreSQL, paired with a zero-polling Pusher Channels KDS and tag-revalidated ISR menus.',
            impact: 'Guaranteed uninterrupted offline counter checkout, instant barista KDS & curbside alerts, exact recipe BOM deductions, and Neon scale-to-zero efficiency.'
        },
        metrics: [
            { label: 'COUNTER POS', value: 'Dexie Offline-First' },
            { label: 'REALTIME KDS', value: 'Pusher Zero-Polling' },
            { label: 'INVENTORY', value: 'Decimal BOM Ledger' },
            { label: 'SHIFT ENGINE', value: '05:00 AM PHT Cutoff' }
        ],
        keyFeatures: [
            {
                title: 'Offline-First Touch POS with UUID Idempotency',
                desc: 'Caches the full catalog in IndexedDB via Dexie.js and queues offline orders with conflict-safe clientOrderUuid sync when connectivity returns.'
            },
            {
                title: 'Zero-Polling Pusher KDS & Curbside Alerts',
                desc: 'Routes tickets instantly to barista stations, syncs 86 out-of-stock toggles via Next.js revalidateTag, and triggers 2nd-floor Curbside "I’m Outside" alerts.'
            },
            {
                title: 'PH SC/PWD Tax Math, BOM Swaps & 05:00 Cutoff',
                desc: 'Unit-tested Philippine Senior/PWD VAT-exempt discounts, milk-swap BOM overrides, and 05:00 AM Asia/Manila business-day shift reconciliation.'
            }
        ],
        techStack: ['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Prisma ORM', 'Dexie.js IndexedDB', 'Pusher Channels', 'Tailwind CSS'],
        image: '/images/pagers-coffee.svg',
        githubLink: 'https://github.com/YtterStick/pagers-coffee',
        liveLink: '#'
    },
    {
        _id: '6',
        title: 'Lantern & Leaf',
        subtitle: 'Moonlit Apothecary — Cozy 3D Action-Adventure & Shopkeeping RPG in Godot 4',
        category: 'GODOT 4 3D GAME',
        featured: false,
        valueProp: 'Cozy 3D Action-Adventure & Apothecary RPG in Godot 4 featuring 3D cauldron brewing, Grimoire symptom diagnosis, and cavern boss delving.',
        highlight: 'Godot 4 3D RPG & Alchemy Loop',
        description: 'A 3D Action-Adventure and Apothecary RPG built in Godot 4 (GDScript) set in Moonhollow—blending wild herb foraging, interactive 3D cauldron brewing, visitor symptom diagnosis, automated overnight shop sales, and risk-reward Crystal Cavern combat.',
        caseStudy: {
            problem: 'Designing a cohesive 3D indie RPG requires tightly connecting exploration loot, crafting mechanics, combat buffs, and town progression without bloated menus.',
            solution: 'Architected modular Godot 4 GDScript state autoloads linking 6 Moonhollow districts, a tactile 3D cauldron & Grimoire diagnosis loop, overnight counter sales, and risk-reward cavern extraction.',
            impact: 'Delivered a complete playable Chapter 1–5 loop featuring Lv. 1–4 staff/cauldron upgrades, Ember Fury & Mist Step potion buffs, village bridge repairs, and the Crystal Guardian boss.'
        },
        metrics: [
            { label: 'ENGINE', value: 'Godot 4 (GDScript)' },
            { label: 'WORLD LOOP', value: '6 Districts + Cavern' },
            { label: 'ALCHEMY', value: '3D Cauldron & Grimoire' },
            { label: 'PROGRESSION', value: 'Ch. 1–5 + Sanctum Boss' }
        ],
        keyFeatures: [
            {
                title: 'Interactive 3D Cauldron & Symptom Diagnosis',
                desc: 'Swirl 2–3 foraged herbs to simmer remedies matched to nightly visitor symptoms using Grandmother’s Grimoire and satchel essence lore.'
            },
            {
                title: 'Overnight Shop Counter & Pippin’s Forge',
                desc: 'Stock brewed elixirs on the cottage counter for automated overnight gold sales to upgrade the Moonlit Staff, Cauldron Tier, and Flask Belt.'
            },
            {
                title: 'Risk-Reward Crystal Cavern & Boss Sanctum',
                desc: 'Cavern loot remains at risk until portal extraction; unseal the Inner Sanctum with Mana Crystals and Iron Ore to battle the Crystal Guardian.'
            }
        ],
        techStack: ['Godot 4', 'GDScript', '3D Action-RPG', 'Game State Architecture'],
        image: '/images/lantern-leaf.svg',
        githubLink: 'https://github.com/YtterStick/cozy-game',
        liveLink: '#'
    },
    {
        _id: '7',
        title: 'Relief Distribution System',
        subtitle: 'Codefest Hackathon Supply-Chain & Emergency Relief Android Platform',
        category: 'ANDROID & CODEFEST',
        featured: false,
        valueProp: 'Competitive hackathon Java & Material 3 Android logistics system orchestrating relief hub inventory flow, routing, and batch scheduling.',
        highlight: 'Codefest Championship Architecture',
        description: 'A supply-chain and emergency relief distribution application built with Java 17+, Android Studio, and modernized Material 3 UI—covering warehouse inventory flow, household allocation, and multi-hub order scheduling.',
        caseStudy: {
            problem: 'Emergency and community distribution drives suffer from duplicate claims, stock bottlenecks across hubs, and crash-prone field tracking tools.',
            solution: 'Engineered an object-oriented Java / Android logistics system under competitive hackathon constraints with Material 3 UI, priority batch routing, and crash-hardened state handling.',
            impact: 'Showcased clean enterprise OOP and rapid mobile delivery standards honed across consecutive STI Codefest Local & Cluster Championships.'
        },
        metrics: [
            { label: 'PLATFORM', value: 'Android · Material 3' },
            { label: 'CORE', value: 'Java 17+ Enterprise OOP' },
            { label: 'ORIGIN', value: 'STI Codefest Sprint' }
        ],
        keyFeatures: [
            {
                title: 'Multi-Hub Inventory & Batch Scheduling',
                desc: 'Tracks stock inflows, warehouse allocations, and scheduled dispatch waves across community distribution hubs.'
            },
            {
                title: 'Modernized Material 3 Mobile Interface',
                desc: 'Clean, high-contrast Android UI built for fast field operation and resilient state transitions.'
            }
        ],
        techStack: ['Java 17+', 'Android Studio', 'Kotlin / Gradle', 'Material 3 UI', 'Enterprise OOP'],
        image: '/images/codefest-dist.svg',
        githubLink: 'https://github.com/YtterStick/distribution-system-codefest',
        liveLink: '#'
    },
    {
        _id: '8',
        title: 'SmartApply MV3',
        subtitle: 'Manifest V3 Chrome Workflow Extension with Google Gemini Screening Assistant',
        category: 'CHROME MV3 & AI',
        featured: false,
        valueProp: 'Chrome Manifest V3 extension combining JSON candidate dictionaries, salary/keyword filtering, single-dispatch tab locking, and Gemini AI form resolution.',
        highlight: 'Manifest V3 + Gemini Form Resolver',
        description: 'A Chrome Manifest V3 extension and local sandbox test harness that streamlines multi-step job application wizards using structured candidate JSON profiles, smart salary/keyword filters, single-dispatch tab mutexes, and optional Google Gemini AI screening answers.',
        caseStudy: {
            problem: 'Applicants waste hours re-entering repetitive profile fields across multi-step application forms while managing duplicate browser tabs and mismatched role listings.',
            solution: 'Built a Manifest V3 background/content architecture with single-dispatch tab locking, salary/keyword pre-filtering, JSON Q&A dictionaries, and Gemini AI resolution for radio, select, checkbox, and numeric prompts.',
            impact: 'Automated repetitive form population with human-in-the-loop audio sentinel alerts and an offline test harness.'
        },
        metrics: [
            { label: 'ARCHITECTURE', value: 'Chrome Manifest V3' },
            { label: 'AI ENGINE', value: 'Google Gemini API' },
            { label: 'CONCURRENCY', value: 'Single-Dispatch Mutex' }
        ],
        keyFeatures: [
            {
                title: 'Gemini AI Multi-Input Screening Resolver',
                desc: 'Maps candidate JSON profiles and Gemini structured responses to radio, dropdown, checkbox, and numeric screening fields.'
            },
            {
                title: 'Single-Dispatch Tab Guard & Human Sentinel',
                desc: 'Prevents duplicate tab spawns, filters listings by salary/keywords, and chimes whenever manual human review is needed.'
            }
        ],
        techStack: ['Chrome Manifest V3', 'JavaScript (ES6+)', 'Google Gemini API', 'DOM Automation'],
        image: '/images/smart-apply.svg',
        githubLink: 'https://github.com/YtterStick/Indeed-Smart-Apply',
        liveLink: '#'
    },
    {
        _id: '9',
        title: 'HR TNA Payroll',
        subtitle: 'Time & Attendance, Payroll Cycles and Benefits Management System',
        category: 'HR & PAYROLL',
        featured: false,
        isPrivate: true,
        valueProp: 'Centralized HR & time-attendance payroll system automating tax, benefits, overtime deductions, and audit logs.',
        highlight: 'Automated Payroll & Audit Logs',
        description: 'An automated human resources, time-and-attendance (TNA), and payroll platform with multi-tier benefits configuration, tax/overtime calculations, and role-based audit trails.',
        caseStudy: {
            problem: 'Manual attendance reconciliation and spreadsheet payroll runs created costly calculation errors, compliance risks, and multi-day payout delays.',
            solution: 'Built a centralized PHP + MySQL payroll engine that syncs attendance logs, automates tax/benefit deductions, and enforces role-based audit trails.',
            impact: 'Eliminated manual spreadsheet reconciliation by automating attendance-to-payroll calculations, tax/benefit deductions, and audit logs.'
        },
        metrics: [
            { label: 'PAYROLL ENGINE', value: 'Automated Runs' },
            { label: 'COMPLIANCE', value: 'Role-Based Audits' },
            { label: 'ARCHITECTURE', value: 'PHP + MySQL + JS' }
        ],
        keyFeatures: [
            {
                title: 'Automated Payroll Calculation',
                desc: 'Dynamic deduction computation for taxes, health benefits, social security, and overtime allowances.'
            },
            {
                title: 'Time & Attendance Auditing',
                desc: 'Accurate logging of employee clock-in/out timestamps, leave credits, and attendance history.'
            },
            {
                title: 'Organization Configuration',
                desc: 'Centralized settings for department structuring, salary grade scaling, and administrative policies.'
            }
        ],
        techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
        image: '/payroll.jpg',
        githubLink: '#',
        liveLink: '#'
    }
];
