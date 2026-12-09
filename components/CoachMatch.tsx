import React, { useEffect, useState } from 'react';
import { Search, Compass, Network, HeartHandshake, Check } from 'lucide-react';
import { useInView } from './Motion';

// Coach-player matching on NCSA. The Coach-Player Alignment Index compares an athlete's
// NTerpret profile with each coach's and returns 0-100%. Same two sample athletes as the
// NTerpret explainer; the coaches are sample staff. Ranges match the Product page.

type Trait = { comm: string; learn: string; drive: string };

const ATHLETES: ({ name: string; initial: string; meta: string } & Trait)[] = [
    { name: 'Maya', initial: 'M', meta: 'Guard · Class of 2027', comm: 'Direct', learn: 'Visual', drive: 'Competitive Edge' },
    { name: 'Carole', initial: 'C', meta: 'Guard · Class of 2027', comm: 'Supportive', learn: 'Kinesthetic', drive: 'Team Commitment' },
];

const COACHES: ({ name: string; program: string } & Trait)[] = [
    { name: 'Coach Reyes', program: 'D1 program · Southeast', comm: 'Direct', learn: 'Visual', drive: 'Competitive Edge' },
    { name: 'Coach Okafor', program: 'D1 program · Midwest', comm: 'Direct', learn: 'Kinesthetic', drive: 'Team Commitment' },
    { name: 'Coach Bennett', program: 'D2 program · Northeast', comm: 'Supportive', learn: 'Kinesthetic', drive: 'Team Commitment' },
];

// [athlete][coach]
const SCORES = [
    [91, 66, 44],
    [42, 71, 89],
];

const tierOf = (s: number) =>
    s >= 75 ? 'Exceptional' : s >= 62.5 ? 'Strong' : s >= 50 ? 'Conditional' : s >= 37.5 ? 'Developmental' : 'Poor';

const USES = [
    { icon: Search, who: 'College coaches', title: 'Search by alignment', body: 'Sort prospects by how well they mesh with your staff, next to Clutch Factor™ and the athletic and academic comparisons already in match analysis.' },
    { icon: Compass, who: 'Families', title: 'Best-aligned programs', body: 'Every report names the coaching styles the athlete responds to. The profile points them to the programs whose staff coach that way.' },
    { icon: Network, who: 'NCSA', title: 'Sharper with every profile', body: 'Each athlete and coach who completes a profile improves every match on the platform. Data no other recruiting platform has.' },
    { icon: HeartHandshake, who: 'IMG Academy+', title: 'The right Academy+ coach', body: 'When a family takes the Academy+ offer, the athlete is paired with the IMG mental performance coach they align with best.' },
];

const DUR = 6500;

const CoachMatch: React.FC = () => {
    const [i, setI] = useState(0);
    const [auto, setAuto] = useState(true);
    const { ref, inView } = useInView<HTMLDivElement>(0.3);
    useEffect(() => {
        if (!auto || !inView) return;
        const t = setInterval(() => setI(v => (v + 1) % ATHLETES.length), DUR);
        return () => clearInterval(t);
    }, [auto, inView]);
    const a = ATHLETES[i];
    const best = SCORES[i].indexOf(Math.max(...SCORES[i]));

    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="match">
            <div className="mb-10 max-w-3xl">
                <p className="nt-kicker mb-3">Coach-Player Alignment Index</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                    The score shows how they perform. Alignment shows who they will perform for.
                </h2>
                <p className="text-lg text-body leading-relaxed">
                    Every athlete&rsquo;s NTerpret&trade; profile shows how they learn, how they take feedback and what drives them.
                    College coaches complete their own. The Alignment Index compares the two and rates every athlete against every
                    coach, from 0 to 100%. On NCSA, a profile becomes a match.
                </p>
            </div>

            {/* LIVE MATCH */}
            <div ref={ref} className="rounded-card border border-line-strong bg-white overflow-hidden mb-6" onMouseEnter={() => setAuto(false)}>
                <div className="px-5 sm:px-8 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Match analysis &middot; sample athletes and coaches</p>
                    <div className="inline-flex p-1 rounded-pill border border-line-strong bg-paper" role="tablist">
                        {ATHLETES.map((x, k) => (
                            <button key={x.name} role="tab" aria-selected={k === i} onClick={() => { setI(k); setAuto(false); }}
                                className={`relative px-4 py-1.5 rounded-pill text-[13px] font-semibold transition-colors duration-200 overflow-hidden ${k === i ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}>
                                {x.name}
                                {k === i && auto && inView && <span key={`p${i}`} className="nt-story-progress absolute left-0 bottom-0 h-[2px] bg-white/60" style={{ animationDuration: `${DUR}ms` }} />}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Athlete */}
                    <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-line bg-paper/60">
                        <div key={a.name} className="nt-story-in">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-ink text-white text-lg font-semibold">{a.initial}</span>
                                <div>
                                    <p className="text-ink text-xl font-semibold tracking-tightest leading-tight">{a.name}</p>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">{a.meta}</p>
                                </div>
                            </div>
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">NTerpret&trade; profile</p>
                            <dl className="divide-y divide-line border-y border-line">
                                {([['Communication', a.comm], ['Learning', a.learn], ['Motivation', a.drive]] as const).map(([k, v]) => (
                                    <div key={k} className="flex items-baseline justify-between gap-3 py-2.5">
                                        <dt className="text-sm text-gray-brand">{k}</dt>
                                        <dd className="text-sm text-ink font-semibold">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>

                    {/* Coaches */}
                    <div className="lg:col-span-8 divide-y divide-line">
                        {COACHES.map((c, k) => {
                            const s = SCORES[i][k];
                            const isBest = k === best;
                            const shared = (['comm', 'learn', 'drive'] as const).filter(d => c[d] === a[d]).length;
                            return (
                                <div key={c.name} className={`p-5 sm:p-6 transition-colors duration-500 ${isBest ? 'bg-chip/50' : ''}`}>
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                <p className="text-ink text-base font-semibold">{c.name}</p>
                                                {isBest && <span key={`b${i}`} className="nt-story-in inline-flex items-center gap-1 rounded-pill bg-ink text-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                                                    <Check size={10} strokeWidth={2.4} /> Best match
                                                </span>}
                                            </div>
                                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mt-0.5">{c.program}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-ink text-3xl font-semibold tracking-tightest tabular-nums leading-none">{s}%</p>
                                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mt-1">{tierOf(s)}</p>
                                        </div>
                                    </div>
                                    <div className="h-2 rounded-full bg-chip overflow-hidden mb-3">
                                        <div className="h-full rounded-full bg-ink transition-[width] duration-1000 ease-out" style={{ width: inView ? `${s}%` : '0%' }} />
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {(['comm', 'learn', 'drive'] as const).map(d => (
                                            <span key={d} className={`rounded-pill px-2.5 py-0.5 text-[11px] border transition-colors duration-500 ${c[d] === a[d] ? 'border-ink bg-ink text-white' : 'border-line-strong text-gray-brand'}`}>{c[d]}</span>
                                        ))}
                                        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand self-center">{shared} of 3 shared</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* WHAT IT DOES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                {USES.map(u => (
                    <div key={u.title} className="bg-white p-6">
                        <u.icon size={20} strokeWidth={1.6} className="text-ink mb-4" />
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1.5">{u.who}</p>
                        <p className="text-ink text-lg font-semibold tracking-tightest mb-2">{u.title}</p>
                        <p className="text-sm text-body leading-relaxed">{u.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CoachMatch;
