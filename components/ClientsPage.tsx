import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo, BookingModal, PageSwitch } from './LandingPage';
import { usePageReveal, CountUp } from './Motion';

// Who uses NTangible: live sport customers, then the conversations outside sport.
// Stage words matter here. Sport logos are customers. Brkthru is a paid pilot that
// starts January 2027. Every other company and defense logo is a conversation and is
// labeled that way. No sports research numbers sit next to the workforce or defense logos.

const STATS = [
    { to: 7000, suffix: '+', label: 'Assessments' },
    { to: 1.2, suffix: 'M', decimals: 1, label: 'Data points' },
    { to: 11, suffix: '', label: 'Sports live' },
    { to: 40, suffix: '+', label: 'Collegiate programs' },
];

const TEAMS: [string, string][] = [
    ['RFK Racing', '/TeamLogos/RFK.png'], ['Hofstra', '/TeamLogos/Hofstra.png'], ['Boston College', '/TeamLogos/BC.png'],
    ['Syracuse', '/TeamLogos/Syracuse.svg.png'], ['Florida Atlantic', '/TeamLogos/FAU.png'], ['Richmond', '/TeamLogos/Richmond.png'],
    ['Butler', '/TeamLogos/Butler.png'], ['Northwood', '/TeamLogos/Northwood.png'], ['Missouri State', '/TeamLogos/Missouri%20State.png'],
    ['Central Michigan', '/TeamLogos/CMU.png'], ['Utah Valley', '/TeamLogos/Utah%20Valley.png'], ['UIndy', '/TeamLogos/UIndy.png'],
    ['Davenport', '/TeamLogos/Davenport.png'], ['McLennan', '/TeamLogos/McLennan.png'], ['USMMA', '/TeamLogos/USMMA.png'],
    ['Waterloo', '/TeamLogos/UWaterloo.png'], ['Carleton', '/TeamLogos/Carleton.png'], ['McGill', '/TeamLogos/Mcgill.png'],
    ['Concordia', '/TeamLogos/Concordia.png'], ['Apollon', '/TeamLogos/Appollon.png'], ['Virginia Glory', '/TeamLogos/VA%20Glory.png'],
    ['Texas Glory', '/TeamLogos/Texas%20Glory.png'], ['Alliance Fastpitch', '/Alliance.png'], ['Future Stars Series', '/FSS.png'],
];

const COMPANIES: { name: string; src: string; cls: string }[] = [
    { name: 'United Airlines', src: '/logos/united.png', cls: 'h-5 sm:h-6' },
    { name: 'SAP', src: '/logos/sap.png', cls: 'h-9 sm:h-10' },
    { name: 'BMW', src: '/logos/bmw.png', cls: 'h-11 sm:h-12' },
    { name: 'Accenture', src: '/logos/accenture.png', cls: 'h-7 sm:h-8' },
];

const DEFENSE: { name: string; src: string; cls: string; note: string }[] = [
    { name: 'Booz Allen Hamilton', src: '/logos/boozallen.png', cls: 'h-4 sm:h-5', note: 'United States · NDA signed' },
    { name: 'Canadian Armed Forces', src: '/logos/dnd.png', cls: 'h-14', note: 'Canada' },
    { name: 'Canadian Special Operations Forces Command', src: '/logos/cansofcom.png', cls: 'h-14', note: 'Canada' },
    { name: 'Royal Canadian Air Force', src: '/logos/rcaf.png', cls: 'h-14', note: 'Canada' },
];

const Stage = ({ children, solid }: { children: React.ReactNode; solid?: boolean }) => (
    <span className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${solid ? 'bg-ink text-white' : 'border border-line-strong bg-white text-body'}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${solid ? 'bg-white' : 'bg-ink/40'}`} />{children}
    </span>
);

const ClientsPage: React.FC = () => {
    const [showBooking, setShowBooking] = useState(false);
    usePageReveal();

    return (
        <div className="min-h-screen bg-paper text-ink relative overflow-x-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none nt-stat-grid"></div>

            <nav className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-3 backdrop-blur-md border-b border-line bg-paper/85">
                <Logo size="small" brand="none" />
                <div className="flex items-center gap-2 sm:gap-4">
                    <PageSwitch current="who" />
                    <button onClick={() => setShowBooking(true)} className="nt-btn-primary !py-2 !px-4 !text-sm max-lg:!hidden lg:inline-flex">Send questions</button>
                </div>
            </nav>

            <div className="relative z-10 w-full pt-28 sm:pt-32">
                {/* HERO */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-14 sm:mb-16 text-center nt-hero">
                    <p className="nt-kicker mb-5">Who uses NTangible</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tightest mb-6 leading-[1.02] text-ink">
                        Live in sport. In demand beyond it.
                    </h1>
                    <p className="text-lg sm:text-xl text-body max-w-3xl mx-auto leading-relaxed mb-8">
                        Colleges, clubs, events and a professional pit crew operation use the assessment today.
                        Companies and defense organizations are now talking with us about the same question:
                        how people perform under pressure.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {[['#sport', 'In sport'], ['#private', 'Private sector'], ['#defense', 'Military and defense']].map(([h, l]) => (
                            <a key={h} href={h} className="nt-btn-link">{l} <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                        ))}
                    </div>
                </section>

                {/* SPORT */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="sport">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <p className="nt-kicker">In sport</p><Stage solid>Live today</Stage>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-8 max-w-3xl">
                        Programs, events and teams already testing.
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                        {STATS.map(s => (
                            <div key={s.label} className="bg-white p-6">
                                <p className="text-ink text-4xl font-semibold tracking-tightest tabular-nums mb-1"><CountUp to={s.to} suffix={s.suffix} decimals={'decimals' in s ? s.decimals : 0} /></p>
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">{s.label}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                        {TEAMS.map(([name, src]) => (
                            <div key={name} className="group bg-white h-24 sm:h-28 flex items-center justify-center p-4 sm:p-5" title={name}>
                                <img src={src} alt={name} loading="lazy"
                                    className={`max-h-full max-w-full object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 ${src.includes('/RFK.') || src.includes('Alliance') ? 'brightness-0' : ''}`} />
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-[12px] text-gray-brand leading-relaxed max-w-3xl">
                        A selection of the programs, clubs and events that have tested with NTangible. NTangible is part of the RFK TeK Alliance,
                        RFK's technology group, where the work is cognitive screening for the pit crews.
                    </p>
                    <div className="mt-8 rounded-card border border-line-strong bg-white overflow-hidden grid grid-cols-1 md:grid-cols-12">
                        <div className="md:col-span-4 flex flex-col items-center justify-center gap-3 p-8 border-b md:border-b-0 md:border-r border-line">
                            <img src="/logos/uf.svg" alt="University of Florida" className="h-10 w-auto brightness-0" />
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-body text-center">Sports Analytics Laboratory</p>
                        </div>
                        <div className="md:col-span-8 p-7 sm:p-8">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Next in college sport</p><Stage>In discussion</Stage>
                            </div>
                            <p className="text-ink text-xl sm:text-2xl font-semibold tracking-tightest leading-snug mb-2">
                                Testing across every varsity program at the University of Florida.
                            </p>
                            <p className="text-body text-[15px] leading-relaxed">
                                We are in discussion with the UF Sports Analytics Laboratory about full-scale testing across Florida's varsity
                                department, with the lab studying the results. Nothing is signed yet.
                            </p>
                        </div>
                    </div>
                </section>

                {/* PRIVATE SECTOR */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="private">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <p className="nt-kicker">Private sector</p><Stage>Pilots being set up</Stage>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4 max-w-3xl">
                        Companies are asking for the workforce version.
                    </h2>
                    <p className="text-lg text-body leading-relaxed mb-8 max-w-3xl">
                        Employers want to know the same thing a coach does: how someone decides when the pressure is on,
                        and how they work with the people around them. The first paid pilot starts in January.
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className="lg:col-span-5 nt-ink-section rounded-card p-7 sm:p-8 flex flex-col">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/55 mb-6">First paid pilot</p>
                            <img src="/logos/brkthru.svg" alt="Brkthru" className="h-9 w-auto self-start mb-6 brightness-0 invert" />
                            <p className="text-white text-3xl sm:text-4xl font-semibold tracking-tightest leading-none mb-1">January 2027</p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-6">Start date</p>
                            <ul className="mt-auto border-t border-white/15">
                                {['Digital media agency, 125+ staff, 1,000+ brands served', 'Inc. 5000, five years running', 'Co-founder an EY Entrepreneur Of The Year® 2026 finalist'].map(f => (
                                    <li key={f} className="py-2.5 border-b border-white/15 last:border-b-0 text-[13px] text-white/80 leading-snug">{f}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-7 rounded-card border border-line-strong bg-white overflow-hidden flex flex-col">
                            <div className="px-6 sm:px-8 py-4 border-b border-line flex items-center justify-between gap-3">
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Also in conversation with</p>
                                <Stage>In discussion</Stage>
                            </div>
                            <div className="grid grid-cols-2 gap-px bg-line flex-1">
                                {COMPANIES.map(c => (
                                    <div key={c.name} className="bg-white min-h-[7rem] flex items-center justify-center p-6">
                                        <img src={c.src} alt={c.name} loading="lazy" className={`${c.cls} w-auto max-w-[70%] object-contain`} />
                                    </div>
                                ))}
                            </div>
                            <p className="px-6 sm:px-8 py-4 border-t border-line text-[12px] text-gray-brand leading-relaxed">
                                Aviation, enterprise software, engineering and consulting. These are conversations about pilots, not customers.
                            </p>
                        </div>
                    </div>
                </section>

                {/* DEFENSE */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="defense">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <p className="nt-kicker">Military and defense</p><Stage>In discussion</Stage>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4 max-w-3xl">
                        The same question, where the pressure is highest.
                    </h2>
                    <p className="text-lg text-body leading-relaxed mb-8 max-w-3xl">
                        Defense organizations in the United States and Canada are in conversations with us about how people
                        lead and perform under pressure, including proposed pilots with operational units.
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                        {DEFENSE.map(d => (
                            <div key={d.name} className="bg-white p-6 flex flex-col items-center text-center">
                                <div className="h-20 flex items-center justify-center mb-4">
                                    <img src={d.src} alt={d.name} loading="lazy" className={`${d.cls} w-auto max-w-full object-contain`} />
                                </div>
                                <p className="text-ink text-sm font-semibold leading-snug mb-1">{d.name}</p>
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">{d.note}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-[12px] text-gray-brand leading-relaxed max-w-3xl">
                        Conversations only. No contract or pilot is in place, and details of the Booz Allen discussion stay under NDA.
                        Outside sport, the assessment informs a decision and never makes one, and a validation study for workforce use is planned as part of the pilots.
                    </p>
                </section>

                {/* WHY IT MATTERS HERE */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                    <div className="rounded-card border border-ink bg-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-8">
                            <p className="nt-kicker mb-3">What this means for IMG Academy</p>
                            <p className="text-ink text-2xl sm:text-3xl font-semibold tracking-tightest leading-tight">
                                The assessment on an NCSA profile is the one employers and defense organizations are asking about.
                                Athletes would carry it first.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                            <a href="/" className="nt-btn-primary">NCSA + Academy+ proposal <ArrowRight size={15} strokeWidth={1.8} className="nt-arrow" /></a>
                            <a href="/academy" className="nt-btn-link">IMG Academy campus <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                        </div>
                    </div>
                </section>
            </div>

            <footer className="relative z-10 w-full border-t border-line bg-paper">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono text-[11px] text-gray-brand uppercase tracking-[0.16em]">
                    <span>&copy; 2026 NTangible, Inc. - Proposal for IMG Academy</span>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <a href="/" className="hover:text-ink">NCSA &amp; IMG Academy+</a>
                        <a href="/academy" className="hover:text-ink">IMG Academy campus</a>
                        <a href="/product" className="hover:text-ink">Product</a>
                        <a href="/who" className="hover:text-ink">Who uses it</a>
                        <a href="/research" className="hover:text-ink">Team &amp; research</a>
                    </div>
                </div>
            </footer>

            {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
        </div>
    );
};

export default ClientsPage;
