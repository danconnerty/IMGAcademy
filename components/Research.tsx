import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { CountUp } from './Motion';
import { FILMS } from './Pitch';

// The research page's numbers. Sources: The D1 Signal (Oct 2026), The Draft Signal (Aug 2026), Grit Isn't Clutch (Oct 2026),
// and Clutch and NIL Potential (Dec 2026, joint with Prodisphere, pre-publication). Every figure keeps its sample.

const D1_URL = 'https://ntangible.co/blog/the-d1-signal-showcase-whitepaper/';
const DRAFT_URL = 'https://ntangible.co/whitepapers/NTangible-The-Draft-Signal-August-2026.pdf';
const GRIT_URL = 'https://ntangible.co/whitepapers/NTangible-Grit-Isnt-Clutch-October-2026.pdf';
const LIB_URL = 'https://ntangible.co/research';

const Mono = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <p className={`font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand ${className}`}>{children}</p>
);
const Card = ({ n, title, tag, href, children }: { n: string; title: string; tag?: string; href?: string; children: React.ReactNode }) => (
    <div className="rounded-card border border-line-strong bg-white overflow-hidden mb-6">
        <div className="px-5 sm:px-8 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
                <Mono>{n} &middot; {title}</Mono>
                {tag && <span className="inline-flex items-center px-2 py-0.5 rounded-pill bg-ink text-white font-mono text-[9px] font-medium uppercase tracking-[0.14em]">{tag}</span>}
            </div>
            {href && <a href={href} target="_blank" rel="noopener noreferrer" className="nt-btn-link shrink-0">Read the paper <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>}
        </div>
        {children}
    </div>
);
const Tiles = ({ items, dark = false }: { items: { big: React.ReactNode; label: string; n: string }[]; dark?: boolean }) => (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-px ${dark ? 'bg-white/15' : 'bg-line'}`}>
        {items.map(t => (
            <div key={t.label} className={`${dark ? 'bg-ink' : 'bg-white'} p-5 sm:p-6`}>
                <p className={`text-4xl sm:text-5xl font-semibold tracking-tightest tabular-nums mb-2 ${dark ? 'text-white' : 'text-ink'}`}>{t.big}</p>
                <p className={`text-sm leading-snug mb-3 ${dark ? 'text-white/80' : 'text-body'}`}>{t.label}</p>
                <p className={`font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums ${dark ? 'text-white/50' : 'text-gray-brand'}`}>{t.n}</p>
            </div>
        ))}
    </div>
);
const Bar = ({ label, pct, of, max = 60, strong = true }: { label: string; pct: number; of: string; max?: number; strong?: boolean }) => (
    <div>
        <div className="flex items-baseline justify-between mb-1.5">
            <p className="text-ink text-[15px] font-semibold">{label}</p>
            <p className="font-mono text-[11px] text-gray-brand tabular-nums">{of}</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex-1 h-4 rounded-full bg-chip border border-line overflow-hidden">
                <div className={`h-full rounded-full nt-grow ${strong ? 'bg-ink' : 'bg-ink/35'}`} style={{ width: `${(pct / max) * 100}%` }} />
            </div>
            <p className="w-16 text-right text-3xl font-semibold text-ink tracking-tightest tabular-nums">{pct}%</p>
        </div>
    </div>
);

const NIL_BANDS = [
    { label: 'Elite · 800+', pct: 25, n: 'n = 28' },
    { label: 'Great · 750-799', pct: 23, n: 'n = 100' },
    { label: 'Above Average · 725-749', pct: 11, n: 'n = 103' },
    { label: 'Average · 651-724', pct: 9, n: 'n = 227' },
    { label: 'Below Average · 650 and under', pct: 9, n: 'n = 76' },
];
// 750+ against below 750, same sport (and division). From Exhibit A and the robustness table of the NIL paper.
const BY_GROUP: { group: string; n: number; score: string; nil: string }[] = [
    { group: 'Baseball', n: 209, score: '+3.5', nil: '+101%' },
    { group: 'Softball', n: 162, score: '+3.6', nil: '+104%' },
    { group: 'Volleyball, football, soccer, basketball', n: 163, score: '+3.2', nil: '+77%' },
    { group: 'Men', n: 283, score: '+3.2', nil: '+84%' },
    { group: 'Women', n: 251, score: '+4.1', nil: '+125%' },
    { group: 'D1', n: 335, score: '+3.1', nil: '+88%' },
    { group: 'D2', n: 199, score: '+3.8', nil: '+91%' },
];

export const ResearchNumbers: React.FC = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="research">
        <div className="mb-8 max-w-3xl">
            <p className="nt-kicker mb-3">The research</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                Athletes at 750 and above commit, perform and earn at higher rates.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                Four studies, one line. 750 is the floor of the Great range on every athlete report, and it is where the
                outcomes step up.
            </p>
        </div>

        {/* HEADLINE */}
        <div className="rounded-card overflow-hidden border border-ink mb-6">
            <Tiles dark items={[
                { big: <><CountUp to={49} suffix="%" /> <span className="text-white/50 text-2xl sm:text-3xl">vs 23%</span></>, label: 'of 750+ scorers reached D1, against those below 750', n: 'Baseball showcase · n = 309' },
                { big: <CountUp to={94} prefix="+" suffix="%" />, label: 'higher estimated NIL potential than peers in the same sport and division', n: 'D1 and D2 · n = 534 · p = .001' },
                { big: <CountUp to={4.0} prefix="+" decimals={1} />, label: 'Prodiscore points over their own teammates, same roster and season', n: 'n = 394 · p < .001' },
                { big: <>761 <span className="text-white/50 text-2xl sm:text-3xl">vs 710</span></>, label: 'average score of drafted athletes, against all baseball players assessed', n: 'MLB Draft 2025-26 · n = 12 of 1,299' },
            ]} />
        </div>

        {/* 1 COLLEGE COMMITMENT */}
        <Card n="1" title="College commitment · The D1 Signal · October 2026" href={D1_URL}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8">
                <div className="lg:col-span-7 space-y-5">
                    <Bar label="Scored 750+" pct={49} of="34 of 69 players" />
                    <Bar label="Scored below 750" pct={23} of="55 of 240 players" strong={false} />
                    <Mono>Reached a D1 roster or commitment</Mono>
                </div>
                <div className="lg:col-span-5">
                    <p className="text-ink text-xl font-semibold tracking-tightest leading-snug mb-3">Baseball showcase study: 49% of 750+ scorers reached D1, vs 23% below 750.</p>
                    <p className="text-sm text-body leading-relaxed mb-4">309 high school baseball showcase players, followed to their college outcome. Observational.</p>
                    <div className="rounded-card border border-line-strong bg-chip p-4">
                        <p className="text-ink text-sm font-semibold mb-1">It reads early.</p>
                        <p className="text-body text-sm leading-relaxed">Athletes who scored 750+ in high school rated <span className="text-ink font-semibold">6.0 Prodiscore points higher</span> in their first D1 or D2 season (67 freshmen, p = .039).</p>
                    </div>
                </div>
            </div>
        </Card>

        {/* 2 NIL */}
        <Card n="2" title="NIL and on-field performance · Clutch and NIL Potential · December 2026" tag="Pre-publication">
            <Tiles items={[
                { big: '+94%', label: 'NIL estimate, same sport and division', n: 'n = 534 · p = .001' },
                { big: '+6.1', label: 'points on Prodisphere\'s on-field performance rating', n: 'p < .001' },
                { big: '2.4×', label: 'as likely to carry an NIL estimate of $1,000 or more', n: '23% vs 10%' },
                { big: '+55%', label: 'NIL potential with last season\'s rating held constant', n: 'n = 258 · p = .039' },
            ]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8 border-t border-line">
                <div className="lg:col-span-7">
                    <Mono className="mb-4">Share with an NIL estimate of $1,000 or more, by Clutch Factor&trade; range</Mono>
                    <div className="space-y-3">
                        {NIL_BANDS.map((b, i) => (
                            <div key={b.label} className="grid grid-cols-[1fr_auto] sm:grid-cols-[13rem_1fr_auto] items-center gap-x-4 gap-y-1">
                                <p className="text-ink text-sm font-semibold">{b.label} <span className="font-mono text-[10px] font-normal text-gray-brand ml-1">{b.n}</span></p>
                                <div className="hidden sm:block h-3 rounded-full bg-chip border border-line overflow-hidden">
                                    <div className={`h-full rounded-full nt-grow ${i < 2 ? 'bg-ink' : 'bg-ink/35'}`} style={{ width: `${(b.pct / 30) * 100}%` }} />
                                </div>
                                <p className="text-ink text-xl font-semibold tracking-tightest tabular-nums w-12 text-right">{b.pct}%</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-5">
                    <p className="text-ink text-xl font-semibold tracking-tightest leading-snug mb-3">A 15-minute score taken before the season lines up with how athletes played and what the market expects them to earn.</p>
                    <ul className="space-y-2 text-sm text-body leading-relaxed">
                        <li><span className="text-ink font-semibold">534 D1 and D2 athletes</span>, eight sports, three seasons: 467 tested in college at 17 programs, plus 67 tested in high school and rated as freshmen.</li>
                        <li><span className="text-ink font-semibold">Against their own teammates</span>, same roster and season, the 750+ group carried more than double the NIL estimate (+111%, p &lt; .001).</li>
                        <li><span className="text-ink font-semibold">Every score was taken before the season</span> it is compared with.</li>
                        <li><span className="text-ink font-semibold">The 750 line was set in advance</span>, before any athlete was matched.</li>
                        <li><span className="text-ink font-semibold">Measured by someone else:</span> ratings and NIL estimates are Prodisphere&rsquo;s.</li>
                    </ul>
                </div>
            </div>
            <p className="px-5 sm:px-8 py-4 border-t border-line text-[12px] text-gray-brand leading-relaxed">
                Joint white paper with Prodisphere, shared here ahead of publication. NIL figures are Prodisphere&rsquo;s estimates of
                potential, not signed deals. The study describes groups of athletes.
            </p>
        </Card>

        {/* 3 SPORT BY SPORT */}
        <Card n="3" title="Sport by sport · the same gap in every group tested">
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left border-b border-line">
                                <th className="pl-5 pr-2 sm:px-8 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand">750+ vs below 750</th>
                                <th className="hidden sm:table-cell px-3 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand text-right">Athletes</th>
                                <th className="px-3 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand text-right">Prodiscore</th>
                                <th className="pr-5 pl-2 sm:px-8 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand text-right">NIL</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                            {BY_GROUP.map(g => (
                                <tr key={g.group}>
                                    <td className="pl-5 pr-2 sm:px-8 py-3 text-ink font-semibold">{g.group}<span className="sm:hidden block font-mono text-[10px] font-normal text-gray-brand mt-0.5">n = {g.n}</span></td>
                                    <td className="hidden sm:table-cell px-3 py-3 text-right font-mono text-[12px] text-gray-brand tabular-nums">{g.n}</td>
                                    <td className="px-3 py-3 text-right text-ink font-semibold tabular-nums">{g.score}</td>
                                    <td className="pr-5 pl-2 sm:px-8 py-3 text-right text-ink text-lg font-semibold tracking-tightest tabular-nums">{g.nil}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="px-5 sm:px-8 py-3 border-t border-line text-[12px] text-gray-brand leading-relaxed">
                        From Clutch and NIL Potential. Every group points the same way. Baseball, men, women and D1 clear statistical
                        significance on their own; softball, the other sports and D2 show a gap of similar size on fewer athletes.
                    </p>
                </div>
                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-line divide-y divide-line">
                    <a href={DRAFT_URL} target="_blank" rel="noopener noreferrer" className="block p-5 sm:p-6 hover:bg-chip/40 transition-colors">
                        <Mono className="mb-2">Baseball · The Draft Signal · August 2026</Mono>
                        <p className="text-3xl font-semibold text-ink tracking-tightest tabular-nums mb-1">761 <span className="text-gray-brand text-xl">vs 710</span></p>
                        <p className="text-sm text-body leading-relaxed">Athletes measured in their MLB Draft year averaged 761, against 710 for all 1,299 baseball players assessed. At least 28 assessed athletes signed professionally in 2025 and 2026.</p>
                    </a>
                    <a href={DRAFT_URL} target="_blank" rel="noopener noreferrer" className="block p-5 sm:p-6 hover:bg-chip/40 transition-colors">
                        <Mono className="mb-2">Baseball · stability on retest</Mono>
                        <p className="text-3xl font-semibold text-ink tracking-tightest tabular-nums mb-1">19 of 25</p>
                        <p className="text-sm text-body leading-relaxed">athletes who scored Great held the Great range when retested (76%).</p>
                    </a>
                    <div className="p-5 sm:p-6">
                        <Mono className="mb-2">Baseball · where 800+ sits</Mono>
                        <p className="text-3xl font-semibold text-ink tracking-tightest tabular-nums mb-1">Top 5%</p>
                        <p className="text-sm text-body leading-relaxed">of every baseball player we have assessed (4.8% of 1,299).</p>
                    </div>
                </div>
            </div>
        </Card>

        {/* 4 GRIT */}
        <Card n="4" title="Grit does not equal clutch · Grit Isn't Clutch · October 2026" href={GRIT_URL}>
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 p-5 sm:p-8">
                    <p className="text-ink text-xl font-semibold tracking-tightest leading-snug mb-5">The grittiest athletes are not the ones who score highest under pressure. Clutch Factor&trade; measures something a grit survey does not.</p>
                    <div className="grid grid-cols-2 gap-px bg-line border border-line rounded-card overflow-hidden">
                        <div className="bg-white p-4">
                            <p className="text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">15 of 26</p>
                            <p className="text-sm text-body leading-snug">of the grittiest athletes scored under 750.</p>
                        </div>
                        <div className="bg-white p-4">
                            <p className="text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">1/6</p>
                            <p className="text-sm text-body leading-snug">of the difference in scores is explained by grit. Five sixths is not.</p>
                        </div>
                    </div>
                    <Mono className="mt-4">164 baseball players · Grit Scale and Clutch Factor&trade; in the same sitting</Mono>
                </div>
                <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-line bg-white flex items-center">
                    <img src="/landing/charts/grit-isnt-clutch.svg" alt="Grit Isn't Clutch: headline findings" loading="lazy" className="w-full h-auto" />
                </div>
            </div>
        </Card>

        {/* 5 PEER REVIEW + LIBRARY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="nt-ink-section rounded-card p-6 sm:p-8 flex flex-col">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-paper/60 mb-4">5 &middot; Peer review &middot; submission coming</p>
                <div className="grid grid-cols-2 gap-6 mb-5">
                    <div>
                        <p className="text-paper text-5xl font-semibold tracking-tightest tabular-nums"><CountUp to={2000} suffix="+" /></p>
                        <p className="text-paper/70 text-sm mt-1">athletes tested in the baseball and softball sample</p>
                    </div>
                    <div>
                        <p className="text-paper text-5xl font-semibold tracking-tightest tabular-nums">2+ yrs</p>
                        <p className="text-paper/70 text-sm mt-1">of research behind the manuscript</p>
                    </div>
                </div>
                <p className="text-paper/80 text-[15px] leading-relaxed mb-5">Our manuscript goes to a peer-reviewed journal soon. It covers how the assessment is built, how consistently it measures, and how scores relate to coach ratings and on-field outcomes.</p>
                <p className="text-paper text-[15px] font-semibold mt-auto pt-4 border-t border-paper/15">Want the early manuscript? Ask and we will send it.</p>
            </div>
            <a href={LIB_URL} target="_blank" rel="noopener noreferrer" className="group rounded-card border border-line-strong bg-white p-6 sm:p-8 flex flex-col hover:border-ink transition-colors">
                <Mono className="mb-4">The library</Mono>
                <p className="text-ink text-5xl font-semibold tracking-tightest tabular-nums mb-1">10</p>
                <p className="text-body text-sm mb-5">white papers published, with Clutch and NIL Potential next.</p>
                <ul className="text-sm text-ink space-y-1.5 mb-6">
                    {['Grit Isn\'t Clutch', 'The D1 Signal', 'The Pressure Test', 'The Draft Signal', 'From Clutch Outcomes to Pressure Behavior'].map(t => <li key={t} className="flex justify-between gap-3 border-b border-line pb-1.5"><span>{t}</span></li>)}
                </ul>
                <span className="nt-btn-primary self-start mt-auto">Read every white paper <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></span>
            </a>
        </div>
    </section>
);

// --- ON STAGE: event photos and films ---
const SHOTS = [
    { src: '/events/disrupt-stage.webp', label: 'TechCrunch Disrupt', cap: 'Startup Battlefield 200, San Francisco', cls: 'md:col-span-2 md:row-span-2' },
    { src: '/events/websummit.webp', label: 'Web Summit', cap: 'Dan Connerty on stage', cls: '' },
    { src: '/events/tedx.webp', label: 'TEDxUW', cap: 'TEDx talk: Measuring the invisible', cls: '' },
    { src: '/events/disrupt-pitch.webp', label: 'TechCrunch Disrupt', cap: 'Pitching the Battlefield judges', cls: '' },
    { src: '/events/disrupt-dan.webp', label: 'TechCrunch Disrupt', cap: 'Dan Connerty, founder and CEO', cls: '' },
];

export const OnStage: React.FC = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="stage">
        <div className="mb-8 max-w-2xl">
            <p className="nt-kicker mb-3">On stage</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05]">Where the work has been shown.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 md:auto-rows-[190px] gap-3 mb-10">
            {SHOTS.map((s, i) => (
                <figure key={s.src} className={`relative rounded-card overflow-hidden border border-line-strong bg-chip group ${s.cls} ${i === 0 ? 'col-span-2 aspect-[3/2] md:aspect-auto' : 'aspect-[4/3] md:aspect-auto'}`}>
                    <img src={s.src} alt={`${s.label}: ${s.cap}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent">
                        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-white/70">{s.label}</p>
                        <p className="text-white text-[13px] font-semibold leading-tight">{s.cap}</p>
                    </figcaption>
                </figure>
            ))}
        </div>
        <p className="nt-kicker mb-4">Films</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {FILMS.map(f => (
                <a key={f.id} href={`https://www.youtube.com/watch?v=${f.id}`} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative rounded-card overflow-hidden border border-line-strong bg-chip aspect-video mb-2.5">
                        <img src={f.poster} alt={f.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                        <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-10 h-10 rounded-full bg-white/90 border border-line-strong flex items-center justify-center text-ink"><Play size={14} strokeWidth={2} className="ml-0.5" /></span>
                        </span>
                    </div>
                    <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-brand mb-0.5">{f.label}</p>
                    <p className="text-ink text-sm font-semibold">{f.title}</p>
                </a>
            ))}
        </div>
    </section>
);
