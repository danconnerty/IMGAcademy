import React from 'react';
import { Check, RefreshCw } from 'lucide-react';
import { CountUp } from './Motion';

// NCSA page: the profile integration, the below-Great share, and the downstream flowchart.

const PAID = 375_000;
const PROFILES = 4_500_000;
const BELOW_GREAT = 0.77; // 75-80% of athletes score below Great; 77% is the midpoint used across the model
const fmt = (n: number) => n.toLocaleString('en-US');

// --- 1. THE PROFILE ---
export const ProfileIntegration = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="product">
        <div className="mb-10 sm:mb-12 max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
                <img src="/NCSA.jpg" alt="NCSA" className="h-6 w-auto object-contain rounded-[3px]" />
                <p className="nt-kicker">01 &middot; Inside the NCSA profile</p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                Your profile will look like this.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                The Clutch Factor&trade; score sits on the athlete card next to GPA and SAT, and college coaches see it in the
                match analysis NCSA already ships. It is one API integration into the profile NCSA has today, not a separate
                app for families to download.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8">
            <figure className="lg:col-span-4">
                <img src="/get-noticed-clutch.png" alt="NCSA athlete profile card with a Clutch Factor score of 823" className="w-full h-auto block rounded-card border border-line-strong bg-white" />
                <figcaption className="mt-3 text-sm text-body leading-relaxed">
                    <span className="text-ink font-semibold">The athlete card.</span> Clutch Factor&trade; next to GPA and SAT, on the card families share with coaches.
                </figcaption>
            </figure>
            <figure className="lg:col-span-4">
                <img src="/match-analysis-aligned.png" alt="NCSA match analysis with the Coach-Player Alignment Index" className="w-full h-auto block rounded-card border border-line-strong bg-white" />
                <figcaption className="mt-3 text-sm text-body leading-relaxed">
                    <span className="text-ink font-semibold">The coach view.</span> The Coach-Player Alignment Index beside NCSA's athletic and academic comparisons.
                </figcaption>
            </figure>
            <div className="lg:col-span-4 rounded-card border border-line-strong bg-white p-6 sm:p-7">
                <p className="nt-kicker mb-4">API native, end to end</p>
                <ol className="space-y-4">
                    {[
                        ['Launch', 'The athlete starts the assessment from their NCSA profile, signed in with their NCSA account.'],
                        ['Score', 'About 15 minutes on their phone, spoken or typed, in their own language.'],
                        ['Write back', 'The score, range and report post straight back to the profile and the coach view by API.'],
                        ['Retest', 'Every 6 to 12 months. The profile updates and the report shows the change.'],
                    ].map(([k, v], i) => (
                        <li key={k} className="flex gap-3">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-ink text-white text-[11px] font-semibold tabular-nums shrink-0 mt-0.5">{i + 1}</span>
                            <p className="text-[15px] text-body leading-relaxed"><span className="text-ink font-semibold">{k}.</span> {v}</p>
                        </li>
                    ))}
                </ol>
                <p className="mt-5 pt-5 border-t border-line text-sm text-gray-brand leading-relaxed">
                    NCSA keeps its design and its data. The same integration extends to SportsRecruits.
                </p>
            </div>
        </div>
    </section>
);

// --- 2. WHO SCORES BELOW GREAT ---
export const BelowGreat = () => {
    const below = Math.round(PAID * BELOW_GREAT / 1000) * 1000;
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 sm:mb-12">
            <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                <p className="nt-kicker mb-3">02 &middot; Every athlete gets a report</p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-8 max-w-3xl">
                    Three in four will score below Great. Each of them is a reason to take the next step.
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                    {[
                        { big: <CountUp to={PAID} />, label: 'Paid NCSA members', body: 'One assessment a year, included in every paid package.' },
                        { big: '75-80%', label: 'Score below Great (under 750)', body: 'The share we see across athletes assessed to date.' },
                        { big: <CountUp to={below} prefix="~" />, label: 'Paid members below Great', body: 'Each one gets a report that ends on an IMG next step.' },
                    ].map(s => (
                        <div key={s.label} className="bg-white p-6">
                            <p className="text-ink text-4xl font-semibold tracking-tightest tabular-nums mb-1">{s.big}</p>
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">{s.label}</p>
                            <p className="text-gray-brand text-sm leading-relaxed">{s.body}</p>
                        </div>
                    ))}
                </div>
                {/* 20 athletes: about 15 below Great, 5 at Great or Elite */}
                <div className="rounded-card border border-line bg-chip/40 p-5 mb-6 flex flex-col md:flex-row md:items-center gap-5">
                    <div className="grid grid-cols-10 gap-1.5 shrink-0">
                        {Array.from({ length: 20 }).map((_, i) => (
                            <svg key={i} viewBox="0 0 20 28" className="nt-rv-cell w-5 h-7" style={{ ['--d' as string]: `${i * 45}ms` }} fill={i < 15 ? 'var(--nt-ink)' : 'none'} stroke="var(--nt-ink)" strokeWidth="1.4">
                                <circle cx="10" cy="6" r="4.3" /><path d="M2.5 27 V19 a7.5 7.5 0 0 1 15 0 V27 Z" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-[15px] text-body leading-relaxed flex-1">
                        <span className="text-ink font-semibold">Out of every 20 athletes tested, about 15 score below Great.</span>{' '}
                        Each of the 15 leaves with a report that points to a next step. The other five carry a score that strengthens their profile.
                    </p>
                </div>
                <p className="text-sm text-gray-brand leading-relaxed">
                    Below Great is not a failing grade. The report frames it as where the athlete is today and what to work on next,
                    and that next step is where IMG Academy+ and NCSA's own services come in. Free profiles (about 4.1M) can add the
                    same assessment for $29.
                </p>
            </div>
        </section>
    );
};

// --- 3. THE FLOWCHART: one integration, every downstream line ---
const Node = ({ k, title, body, dark = false, logo }: { k: string; title: string; body: string; dark?: boolean; logo?: string }) => (
    <div className={`rounded-card border p-5 h-full ${dark ? 'bg-ink border-ink text-paper' : 'bg-white border-line-strong'}`}>
        <div className="flex items-center justify-between gap-3 mb-2">
            <p className={`font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${dark ? 'text-paper/60' : 'text-gray-brand'}`}>{k}</p>
            {logo && <img src={logo} alt="" className="h-5 max-w-[96px] w-auto object-contain rounded-[2px]" />}
        </div>
        <p className={`text-base font-semibold mb-1.5 leading-snug ${dark ? 'text-paper' : 'text-ink'}`}>{title}</p>
        <p className={`text-sm leading-relaxed ${dark ? 'text-paper/70' : 'text-gray-brand'}`}>{body}</p>
    </div>
);
// Connectors: dashed lines whose dashes travel toward the next step
const Right = () => (
    <div className="hidden md:flex items-center justify-center w-10 lg:w-14">
        <svg viewBox="0 0 56 12" className="w-full h-3" fill="none" stroke="var(--nt-ink)" strokeWidth="1.6" strokeLinecap="round">
            <line className="nt-flow-line" x1="2" y1="6" x2="46" y2="6" />
            <path d="M44 1.5 L50 6 L44 10.5" />
        </svg>
    </div>
);
const Down = ({ h = 40 }: { h?: number }) => (
    <div className="flex justify-center py-1.5">
        <svg viewBox={`0 0 12 ${h}`} style={{ height: h }} className="w-3" fill="none" stroke="var(--nt-ink)" strokeWidth="1.6" strokeLinecap="round">
            <line className="nt-flow-line" x1="6" y1="2" x2="6" y2={h - 8} />
            <path d={`M1.5 ${h - 9} L6 ${h - 3} L10.5 ${h - 9}`} />
        </svg>
    </div>
);
// One trunk from the report that fans out to the three outcomes (desktop only)
const Fork = () => (
    <div className="hidden md:block">
        <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="w-full h-[70px]" fill="none" stroke="var(--nt-ink)" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke">
            <path className="nt-flow-line" vectorEffect="non-scaling-stroke" d="M1000 0 V26 Q1000 34 992 34 H208 Q200 34 200 42 V64" />
            <path className="nt-flow-line" vectorEffect="non-scaling-stroke" d="M600 34 V64" />
            <path className="nt-flow-line" vectorEffect="non-scaling-stroke" d="M1000 34 V64" />
            {[200, 600, 1000].map(x => <path key={x} vectorEffect="non-scaling-stroke" d={`M${x - 6} 58 L${x} 66 L${x + 6} 58`} />)}
        </svg>
    </div>
);

export const IntegrationFlow = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="flow">
        <div className="mb-10 max-w-3xl">
            <p className="nt-kicker mb-3">03 &middot; The downstream impact</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                It starts on the profile. Here is everything it feeds.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                One integration, three separate lines: NCSA, IMG Academy+ and IMG Academy. Each one keeps its own revenue.
            </p>
        </div>

        {/* Top row: the core path */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:gap-2 items-stretch">
            <Node k="Start" title="The NCSA profile" body={`${fmt(PAID)} paid members get it included. ${((PROFILES - PAID) / 1_000_000).toFixed(1)}M free profiles see a $29 add-on.`} logo="/NCSA.jpg" />
            <Right />
            <Node k="15 minutes" title="The assessment" body="On the athlete's phone, spoken or typed, in their language. Scored in minutes, with no hardware." />
            <Right />
            <Node k="Back on the profile" title="Score, range and report" body="Clutch Factor™ on the card and in the coach view. A report for the family." dark />
        </div>

        <Fork />
        <div className="md:hidden"><Down /></div>

        {/* Fork */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <div className="rounded-card border border-line-strong bg-chip/50 p-4 text-center">
                <p className="text-ink text-sm font-semibold">Great or Elite (750+)</p>
                <p className="text-gray-brand text-xs">About one in four</p>
            </div>
            <div className="rounded-card border border-ink bg-white p-4 text-center">
                <p className="text-ink text-sm font-semibold">Below Great (under 750)</p>
                <p className="text-gray-brand text-xs">About three in four</p>
            </div>
            <div className="rounded-card border border-line-strong bg-chip/50 p-4 text-center">
                <p className="text-ink text-sm font-semibold">Free profiles</p>
                <p className="text-gray-brand text-xs">{((PROFILES - PAID) / 1_000_000).toFixed(1)}M who pay nothing today</p>
            </div>
        </div>
        <div className="hidden md:grid grid-cols-3 gap-3"><Down h={30} /><Down h={30} /><Down h={30} /></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <Node k="Channel 1 · NCSA" title="A stronger profile" body="A mental performance signal on the card college coaches already search. A reason to stay on a paid package." logo="/NCSA.jpg" />
            <Node k="Channel 2 · IMG Academy+" title="The report's next step" body="Personal Coach (from $799 for 6 sessions), Essentials ($120 a year) or another IMG program, one click from the report." logo="/IMGacademy+.png" />
            <Node k="Channel 1 · NCSA" title="The $29 add-on" body="New revenue on free profiles. NTangible nets the wholesale rate and NCSA keeps the rest. Below-Great buyers flow into Channel 2 too." logo="/NCSA.jpg" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <Node k="Channel 3 · IMG Academy campus" title="Every campus program tested" body="Included at no cost while the integration runs. Not a revenue line." logo="/IMG.png" />
            <Node k="Channel 4 · IMG Academy camps" title="A report for every camp family" body="The same next step after camp: Personal Coach, Essentials or a Total Athlete week." logo="/IMG.png" />
        </div>

        <div className="rounded-card border border-dashed border-line-strong bg-white p-5 flex items-start sm:items-center gap-4">
            <RefreshCw size={20} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-[15px] text-body leading-relaxed">
                <span className="text-ink font-semibold">Then it repeats.</span> Athletes retest every 6 to 12 months. The profile updates,
                the report shows the change, and the next step updates with it. One more reason to renew each year.
            </p>
        </div>
        <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-brand">
            {['Three silos, never netted against each other', 'IMG\'s staff choose what each report offers', 'Projections for every channel below'].map(t => (
                <li key={t} className="flex gap-2"><Check size={16} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" />{t}</li>
            ))}
        </ul>
    </section>
);
