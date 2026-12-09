import React, { useEffect, useRef, useState } from 'react';
import { Search, Compass, Network, HeartHandshake, Check, ArrowRight, User, Users, Radar } from 'lucide-react';
import { useInView } from './Motion';

// Coach-player matching on NCSA. The Coach-Player Alignment Index compares an athlete's
// profile with a coach's across 10 dimensions and returns 0-100%. Maya and Carole are the
// sample athletes used across the product; their numbers against Coach Reyes are the ones
// in the dashboard walkthrough video. The other coaches are sample staff.

const DIMS = ['Role Definition', 'Adaptability Support', 'Communication Style', 'Feedback Cadence', 'Pressure Motivation',
    'Accountability Style', 'Trust Formation', 'Teaching Approach', 'Decision-Making', 'Team Culture'];

const ATHLETES = [
    { name: 'Maya', initial: 'M', meta: 'Guard · Class of 2027', clutch: 872, traits: ['Direct', 'Visual', 'Competitive Edge'] },
    { name: 'Carole', initial: 'C', meta: 'Guard · Class of 2027', clutch: 694, traits: ['Supportive', 'Kinesthetic', 'Team Commitment'] },
];

const COACHES = [
    { name: 'Coach Reyes', program: 'D1 program · Southeast', style: 'Direct, film-led, competitive' },
    { name: 'Coach Okafor', program: 'D1 program · Midwest', style: 'Direct, rep-led, team-first' },
    { name: 'Coach Bennett', program: 'D2 program · Northeast', style: 'Supportive, rep-led, team-first' },
];

// [athlete][coach][dimension], percent alignment on each of the 10 dimensions
const GRID: number[][][] = [
    [
        [82, 86, 90, 80, 92, 78, 76, 84, 91, 81],
        [70, 64, 78, 62, 60, 72, 66, 55, 68, 65],
        [52, 48, 38, 44, 41, 50, 56, 45, 42, 54],
    ],
    [
        [74, 62, 54, 68, 52, 63, 72, 58, 56, 79],
        [72, 70, 58, 74, 66, 76, 73, 78, 64, 79],
        [88, 90, 93, 86, 82, 85, 91, 92, 84, 89],
    ],
];
const avg = (a: number[]) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const SCORES = GRID.map(r => r.map(avg));
const tierOf = (s: number) =>
    s >= 75 ? 'Exceptional' : s >= 62.5 ? 'Strong' : s >= 50 ? 'Conditional' : s >= 37.5 ? 'Developmental' : 'Poor';

const STEPS = [
    { icon: User, k: 'The athlete', t: 'Takes the assessment once', b: 'The same 15-minute sitting that produces the Clutch Factor™ score.' },
    { icon: Users, k: 'The coach', t: 'Completes a coach profile', b: 'How they teach, give feedback and run a program.' },
    { icon: Radar, k: 'The index', t: 'Compares 10 dimensions', b: 'One alignment score from 0 to 100%, for every athlete and coach pair.' },
];

const USES = [
    { icon: Search, who: 'College coaches', title: 'Search by alignment', body: 'Sort prospects by how well they mesh with your staff, next to Clutch Factor™ and the comparisons already in match analysis.' },
    { icon: Compass, who: 'Families', title: 'Best-aligned programs', body: 'The profile points each athlete to the programs whose staff coach the way they respond to best.' },
    { icon: Network, who: 'NCSA', title: 'Sharper with every profile', body: 'Each athlete and coach who completes a profile improves every match on the platform. Data no other recruiting platform has.' },
    { icon: HeartHandshake, who: 'IMG Academy+', title: 'The right Academy+ coach', body: 'Families who take the Academy+ offer are paired with the IMG mental performance coach they align with best.' },
];

// Tween a number array toward a target so the radar morphs between pairs.
const useTween = (target: number[], ms = 900) => {
    const [vals, setVals] = useState(target);
    const from = useRef(target);
    useEffect(() => {
        const start = performance.now(), a = from.current;
        let raf = 0;
        const step = (now: number) => {
            const p = Math.min(1, (now - start) / ms), e = 1 - Math.pow(1 - p, 3);
            const next = target.map((t, k) => a[k] + (t - a[k]) * e);
            from.current = next; setVals(next);
            if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [target.join(','), ms]);
    return vals;
};

const C = 180, R = 112;
const pt = (k: number, r: number) => {
    const a = (Math.PI * 2 * k) / DIMS.length - Math.PI / 2;
    return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
};
const poly = (vals: number[]) => vals.map((v, k) => pt(k, (v / 100) * R).map(n => n.toFixed(1)).join(',')).join(' ');

const RadarChart = ({ vals, on }: { vals: number[]; on: boolean }) => {
    const shown = useTween(on ? vals : vals.map(() => 0));
    return (
        <svg viewBox="-78 -6 516 372" className="w-full h-auto max-w-[540px] mx-auto block" role="img" aria-label="Alignment across 10 dimensions">
            {[0.25, 0.5, 0.75, 1].map(f => (
                <polygon key={f} points={poly(DIMS.map(() => f * 100))} fill="none" stroke="currentColor" className={f === 1 ? 'text-ink/50' : 'text-line-strong'} strokeWidth={f === 1 ? 1.2 : 1} strokeDasharray={f === 1 ? '4 3' : undefined} />
            ))}
            {DIMS.map((d, k) => {
                const [x, y] = pt(k, R), [lx, ly] = pt(k, R + 18);
                const words = d.split(' ');
                return (
                    <g key={d}>
                        <line x1={C} y1={C} x2={x} y2={y} stroke="currentColor" className="text-line" strokeWidth={1} />
                        <text x={lx} y={ly - (words.length - 1) * 5} textAnchor={Math.abs(lx - C) < 12 ? 'middle' : lx > C ? 'start' : 'end'} dominantBaseline="middle"
                            className="fill-gray-brand" style={{ fontSize: 11.5, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', letterSpacing: '0.04em' }}>
                            {words.map((w, n) => <tspan key={n} x={lx} dy={n === 0 ? 0 : 12}>{w}</tspan>)}
                        </text>
                    </g>
                );
            })}
            <polygon points={poly(shown)} className="fill-ink/10 stroke-ink" strokeWidth={2} strokeLinejoin="round" />
            {shown.map((v, k) => { const [x, y] = pt(k, (v / 100) * R); return <circle key={k} cx={x} cy={y} r={3.2} className="fill-ink" />; })}
        </svg>
    );
};

const DUR = 7000;

const CoachMatch: React.FC = () => {
    const [i, setI] = useState(0);
    const [c, setC] = useState(0);
    const [auto, setAuto] = useState(true);
    const { ref, inView } = useInView<HTMLDivElement>(0.25);
    const bestOf = (k: number) => SCORES[k].indexOf(Math.max(...SCORES[k]));
    useEffect(() => {
        if (!auto || !inView) return;
        const t = setInterval(() => setI(v => { const n = (v + 1) % ATHLETES.length; setC(bestOf(n)); return n; }), DUR);
        return () => clearInterval(t);
    }, [auto, inView]);
    const a = ATHLETES[i], best = bestOf(i), vals = GRID[i][c], score = SCORES[i][c];
    const hi = vals.indexOf(Math.max(...vals)), lo = vals.indexOf(Math.min(...vals));
    const pick = (k: number) => { setI(k); setC(bestOf(k)); setAuto(false); };

    return (
        <section className="mb-20 sm:mb-28 scroll-mt-20" id="match">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="mb-10 max-w-3xl">
                    <p className="nt-kicker mb-3">Coach-Player Alignment Index</p>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                        The score shows how they perform. Alignment shows who they will perform for.
                    </h2>
                    <p className="text-lg text-body leading-relaxed">
                        Two athletes with the same stats can be very different to coach. The Alignment Index compares each athlete
                        with each coach and rates how well they will work together. On NCSA, a profile becomes a match.
                    </p>
                </div>

                {/* HOW IT WORKS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                    {STEPS.map((s, k) => (
                        <div key={s.k} className="relative bg-white p-6">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-chip border border-line-strong"><s.icon size={17} strokeWidth={1.6} className="text-ink" /></span>
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">{s.k}</p>
                            </div>
                            <p className="text-ink text-lg font-semibold tracking-tightest mb-1">{s.t}</p>
                            <p className="text-sm text-body leading-relaxed">{s.b}</p>
                            {k < 2 && <span className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 items-center justify-center rounded-full bg-ink text-white"><ArrowRight size={13} strokeWidth={2} /></span>}
                        </div>
                    ))}
                </div>

                {/* LIVE MATCH */}
                <div ref={ref} className="rounded-card border border-line-strong bg-white overflow-hidden mb-6">
                    <div className="px-5 sm:px-8 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Try it &middot; pick an athlete, then a coach</p>
                        <div className="inline-flex p-1 rounded-pill border border-line-strong bg-paper" role="tablist">
                            {ATHLETES.map((x, k) => (
                                <button key={x.name} role="tab" aria-selected={k === i} onClick={() => pick(k)}
                                    className={`relative px-4 py-1.5 rounded-pill text-[13px] font-semibold transition-colors duration-200 overflow-hidden ${k === i ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}>
                                    {x.name}
                                    {k === i && auto && inView && <span key={`p${i}`} className="nt-story-progress absolute left-0 bottom-0 h-[2px] bg-white/60" style={{ animationDuration: `${DUR}ms` }} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Radar */}
                        <div className="lg:col-span-7 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-line">
                            <div className="flex items-start justify-between gap-4 mb-2">
                                <div key={a.name} className="nt-story-in flex items-center gap-3 min-w-0">
                                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-ink text-white text-lg font-semibold shrink-0">{a.initial}</span>
                                    <div className="min-w-0">
                                        <p className="text-ink text-lg font-semibold tracking-tightest leading-tight">{a.name} <span className="text-gray-brand font-normal">with {COACHES[c].name}</span></p>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">{a.meta} &middot; Clutch Factor&trade; {a.clutch}</p>
                                    </div>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className="text-ink text-4xl sm:text-5xl font-semibold tracking-tightest tabular-nums leading-none">{score}%</p>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mt-1">{tierOf(score)}</p>
                                </div>
                            </div>
                            <div className="text-ink"><RadarChart vals={vals} on={inView} /></div>
                            <div className="grid grid-cols-2 gap-px bg-line border border-line rounded-card overflow-hidden">
                                <div className="bg-white p-4">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mb-1">Strongest alignment</p>
                                    <p className="text-ink text-sm font-semibold">{DIMS[hi]} <span className="tabular-nums text-gray-brand font-normal">{vals[hi]}%</span></p>
                                </div>
                                <div className="bg-white p-4">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mb-1">Talk about first</p>
                                    <p className="text-ink text-sm font-semibold">{DIMS[lo]} <span className="tabular-nums text-gray-brand font-normal">{vals[lo]}%</span></p>
                                </div>
                            </div>
                            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-brand">Dashed ring = full alignment with the coach on that dimension &middot; sample data</p>
                        </div>

                        {/* Coaches */}
                        <div className="lg:col-span-5 flex flex-col">
                            <p className="px-5 sm:px-6 pt-5 pb-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">{a.name}&rsquo;s matches, ranked</p>
                            <div className="flex-1 divide-y divide-line border-t border-line">
                                {COACHES.map((_, k) => k).sort((x, y) => SCORES[i][y] - SCORES[i][x]).map(k => {
                                    const co = COACHES[k], s = SCORES[i][k], sel = k === c;
                                    return (
                                        <button key={co.name} onClick={() => { setC(k); setAuto(false); }} aria-pressed={sel}
                                            className={`w-full text-left p-5 sm:p-6 transition-colors duration-300 ${sel ? 'bg-chip/60' : 'hover:bg-chip/30'}`}>
                                            <div className="flex items-start justify-between gap-3 mb-2.5">
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                        <p className="text-ink text-base font-semibold">{co.name}</p>
                                                        {k === best && <span className="inline-flex items-center gap-1 rounded-pill bg-ink text-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]"><Check size={10} strokeWidth={2.4} /> Best match</span>}
                                                    </div>
                                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mt-0.5">{co.program}</p>
                                                </div>
                                                <p className="text-ink text-2xl font-semibold tracking-tightest tabular-nums leading-none shrink-0">{s}%</p>
                                            </div>
                                            <div className="h-1.5 rounded-full bg-chip overflow-hidden mb-2.5">
                                                <div className="h-full rounded-full bg-ink transition-[width] duration-1000 ease-out" style={{ width: inView ? `${s}%` : '0%' }} />
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <p className="text-[13px] text-body">{co.style}</p>
                                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand shrink-0">{tierOf(s)}</p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="px-5 sm:px-6 py-4 border-t border-line bg-paper/60">
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mb-2">{a.name}&rsquo;s NTerpret&trade; profile</p>
                                <div key={a.name} className="nt-story-in flex flex-wrap gap-1.5">
                                    {a.traits.map(t => <span key={t} className="rounded-pill border border-line-strong bg-white px-2.5 py-0.5 text-[12px] text-ink">{t}</span>)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* IN THE PRODUCT TODAY */}
            <div className="nt-ink-section py-14 sm:py-20 my-10 sm:my-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-4">
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/55 mb-3">Live in the product today</p>
                        <h3 className="text-3xl sm:text-4xl font-semibold text-white tracking-tightest leading-[1.08] mb-4">Already running for college staffs.</h3>
                        <p className="text-white/75 text-[15px] leading-relaxed mb-6">
                            This is the coach dashboard programs use now. Same two athletes, one coach: Maya at 84%, Carole at 64%,
                            and what to do about each.
                        </p>
                        <ul className="border-t border-white/15">
                            {['10 dimensions behind every score', 'Five ranges, from Poor to Exceptional', 'Guidance for the coach on every pairing'].map(t => (
                                <li key={t} className="flex items-center gap-2.5 py-2.5 border-b border-white/15 text-[14px] text-white/85"><Check size={14} strokeWidth={2} className="text-white shrink-0" />{t}</li>
                            ))}
                        </ul>
                    </div>
                    <figure className="lg:col-span-8">
                        <div className="rounded-card overflow-hidden border border-white/15 bg-white shadow-lift">
                            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-paper">
                                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" /><span className="w-2.5 h-2.5 rounded-full bg-line-strong" /><span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                                <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">NControl &middot; Player comparison</span>
                            </div>
                            <video src="/media/alignment-walkthrough.mp4" poster="/media/alignment-walkthrough.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block" aria-label="Dashboard walkthrough comparing two sample athletes' alignment with their coach" />
                        </div>
                        <figcaption className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/50">Coach-player alignment in the dashboard &middot; sample athletes</figcaption>
                    </figure>
                </div>
            </div>

            {/* WHAT IT DOES */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <p className="nt-kicker mb-4">What matching adds on NCSA</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                    {USES.map(u => (
                        <div key={u.title} className="group bg-white p-6 transition-colors duration-300 hover:bg-chip/40">
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-chip border border-line-strong mb-4 transition-colors duration-300 group-hover:bg-ink group-hover:border-ink">
                                <u.icon size={18} strokeWidth={1.6} className="text-ink transition-colors duration-300 group-hover:text-white" />
                            </span>
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1.5">{u.who}</p>
                            <p className="text-ink text-lg font-semibold tracking-tightest mb-2">{u.title}</p>
                            <p className="text-sm text-body leading-relaxed">{u.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoachMatch;
