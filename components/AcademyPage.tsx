import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { TestDriveModal } from './TestDriveModal';
import ClutchAssessment from './ClutchAssessment';
import NTerpretAssessment from './NTerpretAssessment';
import TrustedTeams from './TrustedTeams';
import {
    Logo, BookingModal, IMG_DASHBOARD_URL, PageSwitch,
} from './LandingPage';
import { CredibilityStrip, ResearchTeaser, ProductLink } from './Pitch';
import { usePageReveal, FloatChip, ChipLabel, HowieAvatar } from './Motion';
import { RostersUse, CoachingUse, AssistantUse, ProgressUse } from './CampusTool';

// IMG Academy campus proposal. Audience: IMG's Athletic & Personal Development leadership and the
// mental performance staff. Campus access is included at no cost, contingent on the NCSA integration.

const SAFEGUARDS: string[] = [
    'Family consent before any athlete under 18 is assessed.',
    'Development framing on every report: where the athlete is today and what to work on, never a verdict.',
    'Option for athletes under 16 to see ranges instead of exact scores.',
    'Campus data stays with IMG Academy. Nothing goes to NCSA or a college coach without the family choosing to share it.',
    'Not a clinical instrument and never used for diagnosis. Anything clinical stays with IMG\'s licensed staff.',
    'COPPA-aligned, encrypted at rest and in transit.',
];

const PILOT: { n: string; title: string; body: string }[] = [
    { n: '1', title: 'Pick one or two programs', body: 'Your staff choose the teams. We set them up in the dashboard as IMG Academy in a day.' },
    { n: '2', title: 'Baseline and a staff read', body: 'Athletes take the assessment. We walk your staff and coaches through each roster before the first practice that uses it.' },
    { n: '3', title: 'Use it for a season', body: 'A short check-in with the staff at midseason: what they used, what they ignored, what they want changed.' },
    { n: '4', title: 'Readout, then every program', body: 'A written readout for IMG. When the NCSA integration goes live, every campus program gets access at no cost, for as long as it runs.' },
];

const AcademyPage: React.FC = () => {
    const [showTestDrive, setShowTestDrive] = useState(false);
    const [showClutch, setShowClutch] = useState(false);
    const [showNterpret, setShowNterpret] = useState(false);
    const [showBooking, setShowBooking] = useState(false);
    usePageReveal();

    return (
        <div className="min-h-screen bg-paper text-ink relative overflow-x-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none nt-stat-grid"></div>

            <nav className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-3 backdrop-blur-md border-b border-line bg-paper/85">
                <Logo size="small" brand="academy" />
                <div className="flex items-center gap-2 sm:gap-4">
                    <PageSwitch current="academy" />
                    <button onClick={() => setShowBooking(true)} className="nt-btn-primary !py-2 !px-4 !text-sm max-lg:!hidden lg:inline-flex">Send questions</button>
                </div>
            </nav>

            <div className="relative z-10 w-full pt-28 sm:pt-32">
                {/* HERO */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20 text-center relative nt-hero">
                    <FloatChip className="-left-48 top-28">
                        <div className="flex items-center gap-2.5">
                            <HowieAvatar size={36} live />
                            <div><ChipLabel>Howie</ChipLabel><p className="text-xs text-body max-w-[150px] leading-snug">"Direct and one-on-one, after practice."</p></div>
                        </div>
                    </FloatChip>
                    <FloatChip className="-right-44 top-52" slow>
                        <ChipLabel>Retest &middot; Feb 2027</ChipLabel>
                        <p className="text-ink text-sm font-semibold">684 &rarr; 731</p>
                        <p className="text-xs text-body">Above Average</p>
                    </FloatChip>
                    <FloatChip className="-left-40 top-[27rem]" slow>
                        <ChipLabel>Team Read</ChipLabel>
                        <p className="text-ink text-sm font-semibold">IMG Academy Football</p>
                    </FloatChip>
                    <div className="flex justify-center mb-7">
                        <img src="/IMG.png" alt="IMG Academy" className="h-20 sm:h-24 w-auto object-contain" />
                    </div>
                    <p className="nt-kicker mb-5">For IMG Academy &middot; Coaches, staff and families</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tightest mb-6 leading-[1.02] text-ink">
                        One read on every athlete. One message from every coach.
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-body max-w-3xl mx-auto mb-10 leading-relaxed">
                        How each athlete handles pressure and how they like to be coached, an assistant that answers from that
                        read across every IMG program, and progress families can follow from retest to retest. Included at no
                        cost with the NCSA integration.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                        <a href={IMG_DASHBOARD_URL} className="nt-btn-primary nt-btn-hero w-full sm:w-auto">
                            Open IMG Academy's dashboard <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" />
                        </a>
                        <button onClick={() => setShowTestDrive(true)} className="nt-btn-ghost nt-btn-hero w-full sm:w-auto">
                            Try the assessment
                        </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {[['#rosters', 'Rosters'], ['#coaching', 'Coaching'], ['#assistant', 'Howie, the assistant'], ['#progress', 'Progress for parents']].map(([h, l]) => (
                            <a key={h} href={h} className="nt-btn-link">{l} <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                        ))}
                    </div>
                </section>

                <div className="w-full mb-16 sm:mb-20"><TrustedTeams /></div>

                <CredibilityStrip compact />

                <RostersUse />
                <CoachingUse />
                <AssistantUse />
                <ProgressUse />


                {/* SAFEGUARDS */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
                    <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-5">
                            <p className="nt-kicker mb-3">Safeguards for minors</p>
                            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                                Your staff set the rules.
                            </h2>
                            <p className="text-base text-body leading-relaxed">
                                Most of IMG's athletes are minors. These are the defaults; your mental performance staff can
                                tighten any of them.
                            </p>
                        </div>
                        <ul className="lg:col-span-7 space-y-3">
                            {SAFEGUARDS.map(t => (
                                <li key={t} className="flex gap-3 text-[15px] text-body leading-relaxed"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-1" />{t}</li>
                            ))}
                        </ul>
                    </div>
                </section>




                {/* PILOT */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
                    <div className="mb-10 sm:mb-12 max-w-2xl">
                        <p className="nt-kicker mb-3">Starting on campus</p>
                        <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                            One season, one or two programs, then every program.
                        </h2>
                        <p className="text-lg text-body leading-relaxed">
                            The campus pilot runs alongside the NCSA pilot. This time it is built around how your staff and
                            coaches actually use the read, with a check-in at midseason and a written readout at the end.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                        {PILOT.map(p => (
                            <div key={p.n} className="bg-white p-6">
                                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-xs font-semibold tabular-nums mb-4">{p.n}</span>
                                <p className="text-ink text-base font-semibold mb-2 leading-snug">{p.title}</p>
                                <p className="text-gray-brand text-sm leading-relaxed">{p.body}</p>
                            </div>
                        ))}
                    </div>
                    <div className="rounded-card border border-line-strong bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                        <img src="/NCSA.jpg" alt="NCSA" className="h-8 w-auto object-contain shrink-0 self-start sm:self-auto" />
                        <p className="text-sm sm:text-base text-body leading-relaxed flex-1">
                            <span className="font-semibold text-ink">How the campus access is paid for.</span>{' '}
                            It is included with the NCSA integration: one assessment a year in every paid NCSA package, and a
                            lead engine for IMG Academy+. Campus access costs IMG Academy nothing for as long as that integration runs.
                        </p>
                        <a href="/" className="nt-btn-link shrink-0">The NCSA proposal <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                    </div>
                </section>

                {/* CTA */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                    <div className="rounded-card border border-ink bg-white p-7 sm:p-10 text-center">
                        <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                            Choose the first programs.
                        </h2>
                        <p className="text-lg text-body leading-relaxed max-w-2xl mx-auto mb-7">
                            Tell us which teams and which staff, and we will have them in IMG Academy's dashboard within a week.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <button onClick={() => setShowBooking(true)} className="nt-btn-primary nt-btn-hero w-full sm:w-auto">Plan the campus pilot <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></button>
                            <a href={IMG_DASHBOARD_URL} className="nt-btn-ghost nt-btn-hero w-full sm:w-auto">Open the dashboard</a>
                        </div>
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

            {showTestDrive && <TestDriveModal onClose={() => setShowTestDrive(false)} />}
            {showClutch && <ClutchAssessment onBack={() => setShowClutch(false)} />}
            {showNterpret && <NTerpretAssessment onBack={() => setShowNterpret(false)} />}
            {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
        </div>
    );
};

export default AcademyPage;
