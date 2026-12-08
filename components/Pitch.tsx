import React from 'react';
import { ArrowRight, Mic, Globe2, Smartphone, Layers, Play } from 'lucide-react';

// Shared, streamlined sections for both proposals: the voice product, credibility, films, team, next steps.

// --- CREDIBILITY: verified press, stages and awards only (see the ntangible-claims verified list) ---
export type Credit = { name: string; detail: string; logo?: string; dark?: boolean; href?: string };
export const CREDITS: Credit[] = [
    { name: 'TechCrunch Disrupt', detail: 'Startup Battlefield Top 20 finalist · 2026' },
    { name: 'Web Summit', detail: 'Runner-up, IBM Sports Tech challenge · 2026' },
    { name: 'MIT Sloan', detail: 'Analytics Startup Competition' },
    { name: 'Sports Business Journal', detail: 'Feature · June 2026', logo: '/SBJ.png', href: 'https://www.sportsbusinessjournal.com/Articles/2026/06/24/ntangibles-pursuit-to-make-clutch-a-measurable-attribute/?issueId=AKO7YHR2AFDJJJ5NXWKUVL5NJE' },
    { name: 'TEDx', detail: 'Measuring the invisible · TEDxUW', href: 'https://www.youtube.com/watch?v=mhY7L_WyEEw' },
    { name: 'Youth Sports Business Report', detail: '2026 Rising Star Award', logo: '/ysbr.png', dark: true, href: 'https://youthsportsbusinessreport.com/dan-connerty-wins-youth-sports-award-for-rising-star/' },
    { name: 'ALL IN Canada', detail: '2026 Top 100 AI Company' },
    { name: 'SMT Data Challenge', detail: '2026 winners', href: 'https://ntangible.co/blog/smt-data-challenge-2026-shift-happens/' },
    { name: 'MaRS Accelerator', detail: 'Toronto' },
    { name: '1871', detail: 'Innovation Lab · Chicago' },
];

export const CredibilityStrip = ({ credits = CREDITS }: { credits?: Credit[] }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-gray-brand mb-6">As featured, on stage and awarded</p>
        <div className={`grid grid-cols-2 sm:grid-cols-3 ${credits.length > 6 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden`}>
            {credits.map(c => {
                const inner = (
                    <>
                        <div className="h-9 flex items-center justify-center mb-2">
                            {c.logo
                                ? <span className={c.dark ? 'bg-ink rounded-md px-2 py-1 inline-flex' : 'inline-flex'}><img src={c.logo} alt={c.name} className="max-h-7 max-w-[120px] w-auto object-contain" /></span>
                                : <span className="text-ink text-[15px] font-semibold tracking-tightest text-center leading-tight">{c.name}</span>}
                        </div>
                        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-brand text-center leading-snug">{c.detail}</p>
                    </>
                );
                return c.href
                    ? <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer" className="bg-white p-4 sm:p-5 flex flex-col items-center justify-center hover:bg-chip/40 transition-colors">{inner}</a>
                    : <div key={c.name} className="bg-white p-4 sm:p-5 flex flex-col items-center justify-center">{inner}</div>;
            })}
        </div>
    </section>
);

// --- THE PRODUCT: a verbal assessment, any language, any phone ---
export const LANGUAGES = 20;
export const VoiceProduct = ({ onTry, onClutch, onNterpret }: { onTry: () => void; onClutch: () => void; onNterpret: () => void }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="product">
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
                Scoring both outputs costs about <span className="text-ink font-semibold">1.4 cents</span> in compute. The same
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

export const Walkthroughs = ({ dashboardUrl }: { dashboardUrl: string }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="watch">
        <div className="mb-8 max-w-2xl">
            <p className="nt-kicker mb-3">See it working</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05]">
                What the coach sees.
            </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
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
