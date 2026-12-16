import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

// Customer stories carousel for the research page. Facts, quotes and photos come from the published
// stories on ntangible.co (data/stories.ts, data/northwood.ts, data/rfk.ts in the website repo).
// Results are team context, never outcomes the assessment produced.

type Story = {
    id: string; tab: string; kicker: string; title: string; body: string;
    quote: { text: string; speaker: string; role: string };
    facts: { value: string; label: string }[];
    note: string; image: string; alt: string; lockup: string; lockupAlt: string; lockupCls: string;
    story: string; film?: string;
};

const STORIES: Story[] = [
    {
        id: 'hofstra', tab: 'Hofstra Baseball', kicker: 'Customer story · NCAA D1 baseball',
        title: 'How Hofstra Baseball uses NTangible to coach each player differently',
        body: "Hofstra's coaches can see how a player throws, runs and hits. The reports showed them what each player is thinking, and that changed how they talk to each one.",
        quote: { text: '…when you have information on a kid, it then allows myself to kind of step back, you know what, this kid doesn’t need this right now, he needs a different voice…', speaker: 'Chris Rojas', role: 'Associate Head Coach, Hofstra Baseball' },
        facts: [
            { value: '2', label: 'Players from the Hofstra films since drafted' },
            { value: 'Rd 4', label: 'Carlos Martinez, San Francisco Giants, 2026' },
            { value: 'Rd 11', label: 'Dylan Palmer, Pittsburgh Pirates, 2025' },
        ],
        note: 'The players and coaches earned these results. NTangible is one part of how the staff coaches.',
        image: '/stories/hofstra.webp', alt: 'Chris Rojas, Associate Head Coach, in the Hofstra baseball office',
        lockup: '/stories/hofstra-logo.webp', lockupAlt: 'Hofstra Pride', lockupCls: 'h-9',
        story: 'https://ntangible.co/stories/hofstra-baseball/', film: 'https://www.youtube.com/watch?v=DIwamWeF0MA',
    },
    {
        id: 'rfk', tab: 'Roush Fenway Racing', kicker: 'Story · Part of the RFK TeK Alliance',
        title: 'How Roush Fenway Racing uses NTangible in pit crew preparation',
        body: "NTangible is part of the RFK TeK Alliance, Roush Fenway's technology group. The work is pit crew cognitive screening, used in selection, training and development. NTangible does not assess Roush Fenway's drivers.",
        quote: { text: 'Here you’re going to go compete in the Daytona 500 and maybe have six months of experience.', speaker: 'Broc Silvers', role: 'Pit Crew Coach, Roush Fenway Racing' },
        facts: [
            { value: '8.92s', label: 'Best four-tire stop, one Roush Fenway pit crew, 2026' },
            { value: '98%', label: 'Clean-stop rate, same crew' },
        ],
        note: 'Team results during the period NTangible has screened the crews. Context, not outcomes the assessment produced.',
        image: '/stories/rfk.webp', alt: 'Roush Fenway Racing pit crew in preparation',
        lockup: '/stories/rfk-tek-alliance.png', lockupAlt: 'Roush Fenway Racing', lockupCls: 'h-12',
        story: 'https://ntangible.co/stories/rfk-racing/', film: 'https://www.youtube.com/watch?v=45MNCzxmOz4',
    },
    {
        id: 'northwood', tab: 'Northwood University', kicker: 'Customer story · NCAA Division II athletics',
        title: 'How Northwood University uses NTangible across all 20 varsity sports',
        body: 'Athletic director Jeff Curtis put NTangible in front of every head coach. Coaches read each athlete’s Clutch Factor™ score and NTerpret™ report next to film when they recruit, set lineups and coach.',
        quote: { text: 'All 20 of our varsity level sports have been working with [NTangible and its team].', speaker: 'Jeff Curtis', role: 'Director of Athletics, Northwood University' },
        facts: [
            { value: '11-0', label: 'Football, 2026 regular season, G-MAC champions' },
            { value: '28-6', label: "Women's basketball, 2025-26, a program record" },
            { value: '40-22', label: 'Baseball, 2025, first Division II World Series' },
        ],
        note: 'The coaches and athletes earned every result. NTangible is one of the parts behind how they recruit, coach and develop players.',
        image: '/stories/northwood.webp', alt: 'Hantz Stadium at Northwood University on game day',
        lockup: '/stories/northwood-logo.webp', lockupAlt: 'Northwood Timberwolves', lockupCls: 'h-11',
        story: 'https://ntangible.co/stories/northwood-university/',
    },
];

const DWELL = 9000;

export const SuccessStories = () => {
    const [i, setI] = useState(0);
    const [paused, setPaused] = useState(false);
    const touch = useRef<number | null>(null);
    const go = (n: number) => setI((n + STORIES.length) % STORIES.length);

    useEffect(() => {
        if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const t = setTimeout(() => setI(v => (v + 1) % STORIES.length), DWELL);
        return () => clearTimeout(t);
    }, [i, paused]);

    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="stories"
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
                <div className="max-w-2xl">
                    <p className="nt-kicker mb-3">Success stories</p>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05]">How programs use it today.</h2>
                </div>
                <div className="flex items-center gap-2">
                    <button aria-label="Previous story" onClick={() => go(i - 1)} className="w-10 h-10 rounded-full border border-line-strong bg-white flex items-center justify-center text-ink hover:border-ink transition-colors"><ArrowLeft size={16} strokeWidth={1.8} /></button>
                    <button aria-label="Next story" onClick={() => go(i + 1)} className="w-10 h-10 rounded-full border border-line-strong bg-white flex items-center justify-center text-ink hover:border-ink transition-colors"><ArrowRight size={16} strokeWidth={1.8} /></button>
                </div>
            </div>

            {/* Tabs with a progress bar on the active one */}
            <div role="tablist" className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                {STORIES.map((s, n) => (
                    <button key={s.id} role="tab" aria-selected={n === i} onClick={() => go(n)}
                        className={`relative text-left rounded-card border px-3 sm:px-4 py-3 overflow-hidden transition-colors ${n === i ? 'border-ink bg-white' : 'border-line-strong bg-white/60 hover:border-ink'}`}>
                        <span className={`block text-[13px] sm:text-sm font-semibold ${n === i ? 'text-ink' : 'text-gray-brand'}`}>{s.tab}</span>
                        {n === i && <span key={`${i}-${paused}`} className="absolute left-0 bottom-0 h-0.5 bg-ink nt-story-progress" style={{ animationDuration: `${DWELL}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
                    </button>
                ))}
            </div>

            <div className="rounded-card border border-line-strong bg-white overflow-hidden"
                onTouchStart={e => { touch.current = e.touches[0].clientX; }}
                onTouchEnd={e => { if (touch.current === null) return; const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); touch.current = null; }}>
                {STORIES.map((s, n) => n === i && (
                    <div key={s.id} role="tabpanel" className="grid grid-cols-1 lg:grid-cols-12 nt-story-in">
                        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[520px] bg-ink">
                            <img src={s.image} alt={s.alt} className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                            {/* Co-brand lockup on every story image */}
                            <div className="absolute left-4 bottom-4 flex items-center gap-3 bg-white rounded-md px-3 py-2">
                                <img src="/NTangiblelogowhite.PNG" alt="NTangible" className="h-3 w-auto [filter:invert(1)]" />
                                <span className="text-gray-soft text-sm leading-none">&times;</span>
                                <img src={s.lockup} alt={s.lockupAlt} className={`${s.lockupCls} w-auto object-contain`} />
                            </div>
                            {s.film && (
                                <a href={s.film} target="_blank" rel="noopener noreferrer" aria-label={`Watch the ${s.tab} film`} className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-ink hover:scale-105 transition-transform"><Play size={16} strokeWidth={2} className="ml-0.5" /></a>
                            )}
                        </div>
                        <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">{s.kicker}</p>
                            <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tightest leading-[1.1] mb-3">{s.title}</h3>
                            <p className="text-[15px] text-body leading-relaxed mb-6">{s.body}</p>
                            <blockquote className="border-l-2 border-ink pl-4 mb-6">
                                <p className="text-lg text-ink leading-snug mb-2">&ldquo;{s.quote.text}&rdquo;</p>
                                <footer className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">{s.quote.speaker} &middot; {s.quote.role}</footer>
                            </blockquote>
                            <div className={`grid ${s.facts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-3`}>
                                {s.facts.map(f => (
                                    <div key={f.label} className="bg-white p-3.5 sm:p-4">
                                        <p className="text-ink text-2xl sm:text-3xl font-semibold tracking-tightest tabular-nums leading-none mb-1.5">{f.value}</p>
                                        <p className="text-[11px] sm:text-xs text-gray-brand leading-snug">{f.label}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-brand leading-relaxed mb-6">{s.note}</p>
                            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                                <a href={s.story} target="_blank" rel="noopener noreferrer" className="nt-btn-primary">Read the story <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></a>
                                <a href={`${s.story}#case-study`} target="_blank" rel="noopener noreferrer" className="nt-btn-link">Get the case study <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                                {s.film && <a href={s.film} target="_blank" rel="noopener noreferrer" className="nt-btn-link">Watch the film <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-2 mt-5">
                {STORIES.map((s, n) => <button key={s.id} aria-label={`Show ${s.tab}`} onClick={() => go(n)} className={`h-1.5 rounded-full transition-all duration-300 ${n === i ? 'w-8 bg-ink' : 'w-1.5 bg-line-strong hover:bg-gray-soft'}`} />)}
            </div>
        </section>
    );
};
