import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import TrustedTeams from './TrustedTeams';
import { Logo, BookingModal, PageSwitch } from './LandingPage';
import { usePageReveal, CountUp } from './Motion';
import { CredibilityStrip, TeamStrip } from './Pitch';
import { ResearchNumbers, OnStage } from './Research';
import { SuccessStories } from './Stories';

// Third page: the full background behind both proposals. Research, who uses NTangible, credibility, team, films.

const STATS = [
    { to: 7000, suffix: '+', label: 'Assessments' },
    { to: 1.2, suffix: 'M', decimals: 1, label: 'Data points' },
    { to: 11, suffix: '', label: 'Sports live' },
    { to: 40, suffix: '+', label: 'Collegiate programs' },
];

const ResearchPage: React.FC = () => {
    const [showBooking, setShowBooking] = useState(false);
    usePageReveal();

    return (
        <div className="min-h-screen bg-paper text-ink relative overflow-x-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none nt-stat-grid"></div>

            <nav className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-3 backdrop-blur-md border-b border-line bg-paper/85">
                <Logo size="small" brand="none" />
                <div className="flex items-center gap-2 sm:gap-4">
                    <PageSwitch current="research" />
                    <button onClick={() => setShowBooking(true)} className="nt-btn-primary !py-2 !px-4 !text-sm max-lg:!hidden lg:inline-flex">Send questions</button>
                </div>
            </nav>

            <div className="relative z-10 w-full pt-28 sm:pt-32">
                {/* HERO */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-14 sm:mb-16 text-center nt-hero">
                    <p className="nt-kicker mb-5">Research, team and background</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tightest mb-6 leading-[1.02] text-ink">
                        The work behind the score.
                    </h1>
                    <p className="text-lg sm:text-xl text-body max-w-3xl mx-auto mb-10 leading-relaxed">
                        College commitment, on-field performance, NIL potential and the MLB Draft: what scoring 750 and above
                        goes with, and who is using it.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {[['#research', 'Research'], ['#who', 'Who uses it'], ['#stories', 'Success stories'], ['#press', 'Press and awards'], ['#stage', 'On stage'], ['#about', 'Team']].map(([h, l]) => (
                            <a key={h} href={h} className="nt-btn-link">{l} <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                        ))}
                    </div>
                </section>

                {/* RESEARCH */}
                <ResearchNumbers />

                {/* WHO USES IT */}
                <section className="mb-20 sm:mb-24 scroll-mt-20" id="who">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6">
                        <p className="nt-kicker mb-3">Who uses it</p>
                        <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-8 max-w-2xl">
                            Programs, events and teams already testing.
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-10">
                            {STATS.map(s => (
                                <div key={s.label} className="bg-white p-6">
                                    <p className="text-ink text-4xl font-semibold tracking-tightest tabular-nums mb-1"><CountUp to={s.to} suffix={s.suffix} decimals={'decimals' in s ? s.decimals : 0} /></p>
                                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <TrustedTeams />
                </section>

                {/* SUCCESS STORIES */}
                <SuccessStories />

                {/* CREDIBILITY */}
                <CredibilityStrip />

                {/* EVENTS AND FILMS */}
                <OnStage />

                {/* TEAM */}
                <div id="about" className="scroll-mt-20"><TeamStrip /></div>

                {/* BACK TO THE PROPOSALS */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <a href="/" className="group rounded-card border border-line-strong bg-white p-7 hover:border-ink transition-colors">
                            <p className="nt-kicker mb-3">Proposal one</p>
                            <p className="text-ink text-2xl font-semibold tracking-tightest mb-2">NCSA + IMG Academy+</p>
                            <p className="text-body text-[15px] leading-relaxed mb-4">The integration, the revenue channels and the mock projections.</p>
                            <span className="nt-btn-link">Open <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></span>
                        </a>
                        <a href="/academy" className="group rounded-card border border-line-strong bg-white p-7 hover:border-ink transition-colors">
                            <p className="nt-kicker mb-3">Proposal two</p>
                            <p className="text-ink text-2xl font-semibold tracking-tightest mb-2">IMG Academy campus</p>
                            <p className="text-body text-[15px] leading-relaxed mb-4">Every campus program tested, and the season-one pilot.</p>
                            <span className="nt-btn-link">Open <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></span>
                        </a>
                    </div>
                </section>
            </div>

            <footer className="relative z-10 w-full border-t border-line bg-paper">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono text-[11px] text-gray-brand uppercase tracking-[0.16em]">
                    <span>&copy; 2026 NTangible, Inc. - Proposal for IMG Academy</span>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <a href="/product" className="hover:text-ink">Product</a>
                        <a href="/" className="hover:text-ink">NCSA &amp; IMG Academy+</a>
                        <a href="/academy" className="hover:text-ink">IMG Academy campus</a>
                        <a href="/who" className="hover:text-ink">Who uses it</a>
                        <a href="/research" className="hover:text-ink">Team &amp; research</a>
                    </div>
                </div>
            </footer>

            {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
        </div>
    );
};

export default ResearchPage;
