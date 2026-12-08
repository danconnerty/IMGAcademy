import React from 'react';
import { ArrowRight, Mic, Globe2, Smartphone, Layers, Play } from 'lucide-react';

// Shared, streamlined sections for both proposals: the voice product, credibility, films, team, next steps.

// --- CREDIBILITY: verified press, stages and awards only (see the ntangible-claims verified list) ---
// Logos come from the NTangible website repo (public/Features and public/). White-on-transparent marks are
// inverted so they read on paper.
export type Credit = { name: string; detail: string; logo: string; cls?: string; href?: string };
export const CREDITS: Credit[] = [
    { name: 'TechCrunch Disrupt', detail: 'Startup Battlefield Top 20 finalist · 2026', logo: '/press/techcrunch.png', cls: 'h-9', href: 'https://techcrunch.com/2026/08/20/the-2026-startup-battlefield-200-is-here-see-who-made-the-cut/' },
    { name: 'Web Summit', detail: 'Runner-up, IBM Sports Tech challenge · 2026', logo: '/press/websummit.png', cls: 'h-8 [filter:brightness(0)]' },
    { name: 'MIT Sloan Sports Analytics Conference', detail: 'Analytics Startup Competition', logo: '/press/sloan.png', cls: 'h-12 [filter:invert(1)]', href: 'https://www.sloansportsconference.com/' },
    { name: 'Sports Business Journal', detail: 'Feature · June 2026', logo: '/press/sbj.png', cls: 'h-6', href: 'https://www.sportsbusinessjournal.com/Articles/2026/06/24/ntangibles-pursuit-to-make-clutch-a-measurable-attribute/?issueId=AKO7YHR2AFDJJJ5NXWKUVL5NJE' },
    { name: 'TEDx', detail: 'Measuring the invisible · TEDxUW', logo: '/press/tedx.png', cls: 'h-6', href: 'https://www.youtube.com/watch?v=mhY7L_WyEEw' },
    { name: 'Youth Sports Business Report', detail: '2026 Rising Star Award', logo: '/press/ysbr.png', cls: 'h-12 [filter:invert(1)]', href: 'https://youthsportsbusinessreport.com/dan-connerty-wins-youth-sports-award-for-rising-star/' },
    { name: 'ALL IN Canada', detail: '2026 Top 100 AI Company', logo: '/press/allin.png', cls: 'h-10' },
    { name: 'SMT Data Challenge', detail: '2026 winners', logo: '/press/smt-logo.png', cls: 'h-8', href: 'https://ntangible.co/blog/smt-data-challenge-2026-shift-happens/' },
    { name: 'MaRS Discovery District', detail: 'Accelerator · Toronto', logo: '/press/mars.png', cls: 'h-11', href: 'https://www.marsdd.com/' },
    { name: '1871', detail: 'Innovation lab · Chicago', logo: '/press/1871.png', cls: 'h-10', href: 'https://1871.com/' },
];

// compact: one row of logos for the proposal pages. Full: logo plus what it was, for the research page.
export const CredibilityStrip = ({ compact = false }: { compact?: boolean }) => compact ? (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-gray-brand mb-6">Featured, on stage and awarded</p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:gap-x-7">
            {CREDITS.map(c => (
                <img key={c.name} src={c.logo} alt={c.name} title={`${c.name}: ${c.detail}`} loading="lazy"
                    className={`${c.cls ?? 'h-8'} w-auto max-w-[150px] object-contain opacity-80 hover:opacity-100 transition-opacity`} />
            ))}
        </div>
        <p className="text-center mt-6"><a href="/research#press" className="nt-btn-link">What each one was <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a></p>
    </section>
) : (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="press">
        <p className="nt-kicker mb-5">Featured, on stage and awarded</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            {CREDITS.map(c => {
                const inner = (
                    <>
                        <div className="h-14 flex items-center justify-center mb-3">
                            <img src={c.logo} alt={c.name} loading="lazy" className={`${c.cls ?? 'h-8'} w-auto max-w-[150px] object-contain`} />
                        </div>
                        <p className="text-ink text-[13px] font-semibold text-center leading-tight mb-1">{c.name}</p>
                        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-brand text-center leading-snug">{c.detail}</p>
                    </>
                );
                return c.href
                    ? <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="bg-white p-5 flex flex-col items-center justify-start hover:bg-chip/40 transition-colors">{inner}</a>
                    : <div key={c.name} className="bg-white p-5 flex flex-col items-center justify-start">{inner}</div>;
            })}
        </div>
    </section>
);

// --- RESEARCH TEASER: the proposal pages link out to /research for the full section ---
export const ResearchTeaser = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="research">
        <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
                <div className="max-w-2xl">
                    <p className="nt-kicker mb-3">The research</p>
                    <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08]">
                        Athletes at 750 and above commit, perform and earn at higher rates.
                    </h2>
                </div>
                <a href="/research" className="nt-btn-primary self-start md:self-auto shrink-0">Research and team <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                <div className="bg-white p-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">The D1 Signal · published</p>
                    <p className="text-ink text-3xl font-semibold tracking-tightest tabular-nums mb-2">49% <span className="text-gray-brand text-xl">vs 23%</span></p>
                    <p className="text-gray-brand text-sm leading-relaxed">Baseball showcase study: 49% of 750+ scorers reached D1, vs 23% below 750 (309 players, observational).</p>
                </div>
                <div className="bg-white p-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">Clutch and NIL Potential · pre-publication</p>
                    <p className="text-ink text-3xl font-semibold tracking-tightest tabular-nums mb-2">+86%</p>
                    <p className="text-gray-brand text-sm leading-relaxed">Higher estimated NIL potential for 750+ scorers than peers in the same sport and division (467 D1 and D2 athletes, p = .005).</p>
                </div>
                <div className="bg-white p-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">Peer review · submission coming</p>
                    <p className="text-ink text-3xl font-semibold tracking-tightest tabular-nums mb-2">2,000+</p>
                    <p className="text-gray-brand text-sm leading-relaxed">Athletes in the baseball and softball sample behind our peer-review manuscript. Early manuscript on request.</p>
                </div>
            </div>
        </div>
    </section>
);

// --- THE PRODUCT: a verbal assessment, any language, any phone ---
export const LANGUAGES = 20;
export const VoiceProduct = ({ onTry, onClutch, onNterpret }: { onTry: () => void; onClutch: () => void; onNterpret: () => void }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="assessment">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-8">
            <div className="lg:col-span-6">
                <p className="nt-kicker mb-3">The product</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-5">
                    Athletes talk it through. In their own language.
                </h2>
                <p className="text-base sm:text-lg text-body leading-relaxed mb-6">
                    Athletes take the NTangible assessment on their own phone in about 15 minutes. They respond to game
                    situations and pressure scenarios, usually by talking through what they would do and why, with typing
                    available instead. A scoring model developed with NTangible's psychologists reads those answers and
                    returns two outputs: the Clutch Factor™ score from 1 to 1000, and the NTerpret™ profile of how the
                    athlete learns, communicates and approaches competition. There is no hardware, wearable or scan, and results come from what the athlete says, not from the sound of their voice.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <button onClick={onTry} className="nt-btn-primary">Try it now <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></button>
                    <button onClick={onClutch} className="nt-btn-ghost">Sample Clutch Factor™ report</button>
                    <button onClick={onNterpret} className="nt-btn-link">Sample NTerpret™ report <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></button>
                </div>
            </div>
            <div className="lg:col-span-6">
                <div className="rounded-card border border-line-strong bg-ink overflow-hidden shadow-lift">
                    <video src="/media/voice-assessment.mp4" poster="/media/voice-assessment.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block" />
                </div>
            </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            {[
                { icon: Mic, big: 'Spoken', label: 'Answered out loud', body: 'The athlete talks through each scenario. Typing is there for anyone who prefers it.' },
                { icon: Globe2, big: `${LANGUAGES}`, label: 'Languages', body: 'Athletes take it in their own language, so one integration covers NCSA\'s international families too.' },
                { icon: Smartphone, big: '15 min', label: 'On any phone', body: 'No hardware, no proctor, no appointment. It runs inside a profile, a camp check-in or a team app.' },
                { icon: Layers, big: '11', label: 'Sports live', body: 'A new sport takes about two days to build. 7,000+ assessments and 1.2M data points so far.' },
            ].map(s => (
                <div key={s.label} className="bg-white p-5 sm:p-6">
                    <s.icon size={20} strokeWidth={1.8} className="text-ink mb-3" />
                    <p className="text-2xl sm:text-3xl font-semibold text-ink tracking-tightest tabular-nums">{s.big}</p>
                    <p className="text-ink text-sm font-semibold mb-1.5">{s.label}</p>
                    <p className="text-gray-brand text-[13px] leading-relaxed">{s.body}</p>
                </div>
            ))}
        </div>
        <div className="mt-5 rounded-card border border-line-strong bg-white p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center">
            <p className="md:col-span-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Built to scale</p>
            <p className="md:col-span-9 text-sm sm:text-[15px] text-body leading-relaxed">
                No hardware and nothing to install, so it scales from one team to millions of profiles. The same
                assessment runs on a recruiting profile, at a camp, in a classroom and with a team, so one integration serves
                NCSA, SportsRecruits, Elevate, IMG Academy+ and IMG Academy's campus.
            </p>
        </div>
    </section>
);

// --- SEE IT WORKING: walkthroughs and films ---
export const FILMS = [
    { id: 'dyoVse-bKx4', title: 'NTangible in 90 seconds', label: 'Overview', poster: '/landing/films/ntangible-90.jpg' },
    { id: 'mhY7L_WyEEw', title: 'Measuring the invisible', label: 'TEDx talk · TEDxUW', poster: 'https://i.ytimg.com/vi/mhY7L_WyEEw/hqdefault.jpg' },
    { id: 'kqmujCqo3TE', title: 'Who do you hand the ball to?', label: 'Soccer', poster: 'https://i.ytimg.com/vi/kqmujCqo3TE/hqdefault.jpg' },
    { id: '45MNCzxmOz4', title: 'Six Months to Daytona', label: 'RFK Racing · Part of the RFK TeK Alliance', poster: '/landing/films/rfk-poster.webp' },
    { id: 'DIwamWeF0MA', title: 'A Different Voice', label: 'Hofstra Baseball', poster: '/landing/films/hofstra-poster.webp' },
];

export const Walkthroughs = ({ dashboardUrl, films = false }: { dashboardUrl: string; films?: boolean }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="watch">
        <div className="mb-8 max-w-2xl">
            <p className="nt-kicker mb-3">See it working</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05]">
                What the coach sees.
            </h2>
        </div>
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 ${films ? 'mb-8' : ''}`}>
            <figure className="lg:col-span-8 rounded-card border border-line-strong bg-white overflow-hidden">
                <video src="/media/ncontrol-tour.mp4" poster="/media/ncontrol-tour.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block bg-chip" />
            </figure>
            <div className="lg:col-span-4 flex flex-col justify-center">
                <p className="text-ink text-lg font-semibold mb-2">NControl, the coach view</p>
                <p className="text-body text-[15px] leading-relaxed mb-5">
                    The roster, recruiting, side-by-side comparison, the Coach-Player Alignment Index and Howie, the AI
                    assistant, in one place. Set up as IMG Academy, with sample rosters, so you can click through it yourself.
                </p>
                <a href={dashboardUrl} className="nt-btn-primary self-start">Open IMG Academy's dashboard <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></a>
            </div>
        </div>
        {films && <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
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
        </div>}
    </section>
);

// --- THE TEAM (compact) ---
const TEAM = [
    { name: 'Dan Connerty', role: 'Founder and CEO', photo: '/landing/team/dan.webp', line: 'Former professional baseball player; founded Baseball Development Group.' },
    { name: 'Dr. Ed Levine', role: 'Chief Science Advisor', photo: '/landing/team/ed-levine.webp', line: 'The godfather of U.S. I/O psychology; Professor Emeritus, University of South Florida.' },
    { name: 'Dr. Jon Levine', role: 'Director of Science', photo: '/landing/team/jon-levine.webp', line: 'I/O psychologist with over 25 years building assessment programs.' },
    { name: 'Howie Schwartz', role: 'Executive Advisor, Sports Psychology', photo: '/landing/team/howie-schwartz.webp', line: 'Clinical psychologist with four decades in sport, across Major League Baseball.' },
];

export const TeamStrip = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
        <p className="nt-kicker mb-5">The people behind it</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            {TEAM.map(t => (
                <div key={t.name} className="bg-white p-5 flex gap-4 items-start">
                    <img src={t.photo} alt={t.name} loading="lazy" className="w-12 h-12 rounded-full object-cover grayscale shrink-0" />
                    <div>
                        <p className="text-ink text-sm font-semibold">{t.name}</p>
                        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-gray-brand mb-1.5">{t.role}</p>
                        <p className="text-gray-brand text-[12.5px] leading-snug">{t.line}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
);

// --- NEXT STEPS ---
export const NextSteps = ({ steps, title, onCta, cta }: { steps: { title: string; body: string }[]; title: string; onCta: () => void; cta: string }) => (
    <section className="nt-ink-section py-20 md:py-24" id="next">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-paper/60 mb-3">Next steps</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-paper tracking-tightest leading-[1.05] mb-10 max-w-3xl">{title}</h2>
            <div className={`grid grid-cols-1 ${steps.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'} gap-px bg-paper/15 border border-paper/15 rounded-card overflow-hidden mb-10`}>
                {steps.map((s, i) => (
                    <div key={s.title} className="bg-ink p-6">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-paper text-ink text-xs font-semibold tabular-nums mb-4">{i + 1}</span>
                        <p className="text-paper text-base font-semibold mb-2">{s.title}</p>
                        <p className="text-paper/70 text-sm leading-relaxed">{s.body}</p>
                    </div>
                ))}
            </div>
            <button onClick={onCta} className="nt-btn-primary-inverse nt-btn-hero">{cta} <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></button>
        </div>
    </section>
);

// --- LINK TO THE PRODUCT PAGE: the proposals explain use; /product explains the product ---
export const BehindTheScore = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="score">
        <div className="mb-8 max-w-3xl">
            <p className="nt-kicker mb-3">What the number means</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">What sits behind the score on the profile.</h2>
            <p className="text-lg text-body leading-relaxed">Clutch Factor&trade; is built to measure how an athlete processes, stays composed and makes decisions under simulated high-stakes pressure. 1 to 1000, five ranges, the same on every profile.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-card border border-line-strong bg-white p-6 flex flex-col">
                <div className="divide-y divide-line-strong">
                    {[['Processing', 'How they read the situation when the stakes go up.'], ['Composure', 'Whether they stay steady as the moment gets bigger.'], ['Decisions', 'The call they make, and whether it holds.']].map(([t, b]) => (
                        <div key={t} className="py-3.5 first:pt-0">
                            <p className="text-ink font-semibold">{t}</p>
                            <p className="text-body text-[15px] leading-relaxed">{b}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-6 border-t border-line-strong pt-5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">The five ranges</p>
                    <div className="space-y-2">
                        {[['Elite', '800+'], ['Great', '750-799'], ['Above Average', '725-749'], ['Average', '651-724'], ['Below Average', '650 and under']].map(([l, r], i) => (
                            <div key={l} className="flex items-center gap-3">
                                <span className="flex gap-0.5 w-20 shrink-0">{[0, 1, 2, 3, 4].map(j => <span key={j} className={`h-1.5 flex-1 rounded-full ${j <= 4 - i ? 'bg-ink' : 'bg-chip'}`} />)}</span>
                                <span className="text-ink text-sm font-semibold">{l}</span>
                                <span className="font-mono text-[11px] text-gray-brand tabular-nums ml-auto">{r}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <a href="/product#clutch" className="nt-btn-link mt-auto pt-5 self-start">What each range means <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
            </div>
            <div className="lg:col-span-7 rounded-card border border-line-strong bg-ink overflow-hidden flex flex-col">
                <video src="/media/ntent-voice-model.mp4" poster="/media/ntent-voice-model.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block" aria-label="NTent voice model reading the same answer from two sample athletes" />
                <div className="p-5 sm:p-6 border-t border-white/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 mb-2">In training · NTent · sample athletes</p>
                    <p className="text-white text-lg font-semibold tracking-tightest mb-1.5">Next: does the athlete believe what they&rsquo;re saying?</p>
                    <p className="text-white/70 text-[15px] leading-relaxed mb-3">NTent is the voice model we are training to read that. It is built to protect every assessment and make the score more accurate, behind the same API.</p>
                    <a href="/product#ntent" className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white underline underline-offset-4">How NTent works <ArrowRight size={12} strokeWidth={1.8} /></a>
                </div>
            </div>
        </div>
    </section>
);

export const ProductLink = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
        <a href="/product" className="group rounded-card border border-line-strong bg-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-8 hover:border-ink transition-colors">
            <div className="flex-1">
                <p className="nt-kicker mb-2">The product</p>
                <p className="text-ink text-xl sm:text-2xl font-semibold tracking-tightest mb-1.5">The assessment, Clutch Factor&trade;, NTerpret&trade;, the Alignment Index and the dashboard.</p>
                <p className="text-body text-[15px] leading-relaxed">Spoken in 20 languages, about 15 minutes on any phone, 11 sports live. Everything it does, on one page.</p>
            </div>
            <span className="nt-btn-primary self-start md:self-auto shrink-0">See the product <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></span>
        </a>
    </section>
);
