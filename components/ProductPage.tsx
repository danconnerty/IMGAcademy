import React, { useState } from 'react';
import { ArrowRight, Check, LayoutGrid, FileText, Grid2x2, Users, ClipboardList, MessageSquare, RefreshCw, Download } from 'lucide-react';
import { TestDriveModal } from './TestDriveModal';
import ClutchAssessment from './ClutchAssessment';
import NTerpretAssessment from './NTerpretAssessment';
import { Logo, BookingModal, PageSwitch, IMG_DASHBOARD_URL } from './LandingPage';
import { VoiceProduct, CredibilityStrip } from './Pitch';
import { CoachingCard, ChatCard } from './CampusTool';
import { usePageReveal, HowieAvatar } from './Motion';

// The product, explained once for both proposals: the assessment, Clutch Factor, NTerpret,
// the Coach-Player Alignment Index and the dashboard. How NCSA and IMG Academy use it lives on their own pages.

const CLUTCH_TIERS = [
    { label: 'Below Average', span: '650 and under', from: 0, to: 650 },
    { label: 'Average', span: '651-724', from: 651, to: 724 },
    { label: 'Above Average', span: '725-749', from: 725, to: 749 },
    { label: 'Great', span: '750-799', from: 750, to: 799 },
    { label: 'Elite', span: '800+', from: 800, to: 1000 },
];
const MEASURES = [
    { n: '01', title: 'Processing', body: 'How the athlete takes in the situation and reads what matters when the stakes go up.' },
    { n: '02', title: 'Composure', body: 'Whether they stay steady as the moment gets bigger.' },
    { n: '03', title: 'Decisions', body: 'The call they make, and whether it holds up as the pressure rises.' },
];
// Meanings follow the athlete report, tier for tier.
const TIER_MEANING: Record<string, string> = {
    'Elite': 'Strong awareness and composure in big moments. Tends to perform well when the pressure peaks.',
    'Great': 'The stability and decision-making that college coaches look for in high-pressure moments.',
    'Above Average': 'Handles pressure well. The report\'s exercises build the skills behind the score.',
    'Average': 'The foundation is there. Consistency under stress is the part to work on next.',
    'Below Average': 'Pressure may be pulling focus in game situations. The exercises target the skills behind the score.',
};
const NTENT_POINTS = [
    { title: 'Protects every assessment', body: 'An answer that sounds right but is not believed gets flagged, instead of being scored at face value.' },
    { title: 'A more accurate score', body: 'Built to weigh how an answer is said alongside what is said, so the number reflects the athlete and not a rehearsed answer.' },
    { title: 'Shows a coach where to step in', body: 'A flag is a conversation for the coach to have. It is not a verdict on the athlete.' },
];
const ALIGN_TIERS = [
    { label: 'Poor', span: '0-37%' },
    { label: 'Developmental', span: '37.5-49%' },
    { label: 'Conditional', span: '50-62%' },
    { label: 'Strong', span: '62.5-74%' },
    { label: 'Exceptional', span: '75-100%' },
];
const QUADRANTS = [
    { name: 'Trust / Anchors', rule: 'Clutch 750+, alignment 62.5%+', body: 'The players the staff can lean on late in games.' },
    { name: 'High Reward / High Maintenance', rule: 'Clutch 750+, alignment under 62.5%', body: 'Strong under pressure, coached differently.' },
    { name: 'Culture Carriers', rule: 'Clutch under 750, alignment 62.5%+', body: 'Aligned with the staff, with room to build under pressure.' },
    { name: 'Close Eye', rule: 'Clutch under 750, alignment under 62.5%', body: 'Where development and communication time goes first.' },
];
const FEATURES: { icon: React.ElementType; title: string; body: string; shot?: string }[] = [
    { icon: LayoutGrid, title: 'Roster', body: 'Every team, with each player\'s Clutch Factor™ and alignment, filtered by position, coach, testing round and class.', shot: '/shots/img-demo/team-football.webp' },
    { icon: FileText, title: 'Team Read', body: 'A written read after each testing round: the roster\'s strengths, its gaps and where to start.', shot: '/shots/img-demo/team-read.webp' },
    { icon: Grid2x2, title: 'Alignment Matrix', body: 'Players grouped by pressure response and coach alignment, for each coach on staff.', shot: '/shots/img-demo/matrix.webp' },
    { icon: Users, title: 'Recruit Board', body: 'Incoming athletes on the same scale, with invites, testing status and alignment to your staff.', shot: '/shots/img-demo/recruit-board.webp' },
    { icon: ClipboardList, title: 'Development plans', body: 'For each athlete, the two or three things to work on first, written from their reports.' },
    { icon: MessageSquare, title: 'Howie, the assistant', body: 'Ask Howie about any roster in plain language: who is pressing, how to approach a player, who they align with.' },
    { icon: RefreshCw, title: 'Testing rounds and retests', body: 'Send a retest from any profile. Every 6 to 12 months, rounds sit side by side.' },
    { icon: Download, title: 'Decision pack', body: 'Export a player or roster read to share with staff, in one file.' },
];

const Section = ({ id, kicker, title, body, children }: { id: string; kicker: string; title: string; body: React.ReactNode; children: React.ReactNode }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id={id}>
        <div className="mb-10 max-w-3xl">
            <p className="nt-kicker mb-3">{kicker}</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">{title}</h2>
            <div className="text-lg text-body leading-relaxed">{body}</div>
        </div>
        {children}
    </section>
);
const Ticks = ({ items }: { items: string[] }) => (
    <ul className="space-y-2.5">
        {items.map(t => <li key={t} className="flex gap-3 text-[15px] text-body leading-relaxed"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-1" />{t}</li>)}
    </ul>
);
const Scale = ({ tiers, title }: { tiers: { label: string; span: string }[]; title: string }) => (
    <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">{title}</p>
        <div className="grid grid-cols-5 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            {tiers.map((t, i) => (
                <div key={t.label} className="bg-white p-3 sm:p-4">
                    <div className="flex gap-0.5 mb-2.5">{[0, 1, 2, 3, 4].map(j => <span key={j} className="h-1.5 flex-1 rounded-full bg-chip overflow-hidden">{j <= i && <span className="block h-full bg-ink nt-grow" style={{ transitionDelay: `${300 + i * 120 + j * 60}ms` }} />}</span>)}</div>
                    <p className="text-ink text-[13px] sm:text-sm font-semibold leading-tight">{t.label}</p>
                    <p className="font-mono text-[10px] text-gray-brand tabular-nums mt-0.5">{t.span}</p>
                </div>
            ))}
        </div>
    </div>
);

const ProductPage: React.FC = () => {
    const [showTestDrive, setShowTestDrive] = useState(false);
    const [showClutch, setShowClutch] = useState(false);
    const [showNterpret, setShowNterpret] = useState(false);
    const [showBooking, setShowBooking] = useState(false);
    usePageReveal();

    return (
        <div className="min-h-screen bg-paper text-ink relative overflow-x-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none nt-stat-grid"></div>

            <nav className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-3 backdrop-blur-md border-b border-line bg-paper/85">
                <Logo size="small" brand="none" />
                <div className="flex items-center gap-2 sm:gap-4">
                    <PageSwitch current="product" />
                    <button onClick={() => setShowBooking(true)} className="nt-btn-primary !py-2 !px-4 !text-sm max-sm:!hidden sm:inline-flex">Send questions</button>
                </div>
            </nav>

            <div className="relative z-10 w-full pt-28 sm:pt-32">
                {/* HERO */}
                <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-14 sm:mb-16 text-center nt-hero">
                    <p className="nt-kicker mb-5">The product</p>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tightest mb-6 leading-[1.02] text-ink">
                        One assessment. Two reports. One dashboard.
                    </h1>
                    <p className="text-lg sm:text-xl text-body max-w-3xl mx-auto mb-10 leading-relaxed">
                        A 15-minute spoken assessment returns the Clutch Factor&trade; score and the NTerpret&trade; profile. The
                        Coach-Player Alignment Index and the coach dashboard put both to work for every team.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                        <button onClick={() => setShowTestDrive(true)} className="nt-btn-primary nt-btn-hero w-full sm:w-auto">Try the assessment <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></button>
                        <a href={IMG_DASHBOARD_URL} className="nt-btn-ghost nt-btn-hero w-full sm:w-auto">Open the dashboard</a>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {[['#assessment', 'The assessment'], ['#clutch', 'Clutch Factor™'], ['#nterpret', 'NTerpret™'], ['#alignment', 'Alignment Index'], ['#ntent', 'NTent'], ['#dashboard', 'The dashboard and Howie']].map(([h, l]) => (
                            <a key={h} href={h} className="nt-btn-link">{l} <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                        ))}
                    </div>
                </section>

                <CredibilityStrip compact />

                {/* THE ASSESSMENT */}
                <VoiceProduct onTry={() => setShowTestDrive(true)} onClutch={() => setShowClutch(true)} onNterpret={() => setShowNterpret(true)} />

                {/* CLUTCH FACTOR */}
                <Section id="clutch" kicker="Output one · Clutch Factor™" title="How decision-making holds up under pressure."
                    body="A score from 1 to 1000, built to measure how an athlete's decisions hold up as the leverage rises. Staff use it alongside scouting, film and what they see in competition.">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">What it measures</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-4">
                        {MEASURES.map(m => (
                            <div key={m.n} className="bg-white p-6">
                                <p className="font-mono text-[11px] text-gray-brand mb-3">{m.n}</p>
                                <p className="text-ink text-xl font-semibold tracking-tightest mb-2">{m.title}</p>
                                <p className="text-body text-[15px] leading-relaxed">{m.body}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-brand leading-relaxed max-w-3xl mb-12">
                        The athlete works through game situations and pressure scenarios from their own sport and talks through what they
                        would do and why. The score comes from those answers. It does not ask athletes to rate themselves.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">What a score means</p>
                            <div className="border border-line-strong rounded-card overflow-hidden bg-white divide-y divide-line-strong">
                                {[...CLUTCH_TIERS].reverse().map((t, i) => (
                                    <div key={t.label} className="p-4 sm:p-5 grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-4 items-start">
                                        <div>
                                            <p className="font-mono text-[11px] text-gray-brand tabular-nums mb-2">{t.span}</p>
                                            <div className="flex gap-0.5">{[0, 1, 2, 3, 4].map(j => <span key={j} className="h-1.5 flex-1 rounded-full bg-chip overflow-hidden">{j <= 4 - i && <span className="block h-full bg-ink nt-grow" style={{ transitionDelay: `${300 + i * 100 + j * 60}ms` }} />}</span>)}</div>
                                        </div>
                                        <div>
                                            <p className="text-ink font-semibold leading-tight mb-1">{t.label}</p>
                                            <p className="text-body text-[15px] leading-relaxed">{TIER_MEANING[t.label]}</p>
                                            {t.label === 'Great' && (
                                                <p className="text-[13px] text-gray-brand leading-relaxed mt-2">
                                                    Baseball showcase study: 49% of 750+ scorers reached D1, vs 23% below 750.{' '}
                                                    <a href="https://ntangible.co/blog/the-d1-signal-showcase-whitepaper/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-ink">Read the study</a>
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-gray-brand leading-relaxed mt-4">
                                750 is the line between Above Average and Great. About three in four athletes score below it, and the
                                report frames that as where they are today and what to work on next.
                            </p>
                        </div>
                        <div className="lg:col-span-5 space-y-5">
                            <div className="rounded-card border border-line-strong bg-white p-6">
                                <p className="nt-kicker mb-4">How to read it</p>
                                <Ticks items={[
                                    'A baseline, not a label. About a third of clutch performance is trainable, and that third is the part worth coaching.',
                                    'One input for staff, next to scouting and film. It does not predict any one athlete\'s future.',
                                    'A change on a retest shows how the athlete answered. Staff confirm it in practice and games.',
                                ]} />
                            </div>
                            <div className="rounded-card border border-line-strong bg-white p-6">
                                <p className="nt-kicker mb-4">What the report gives the athlete</p>
                                <Ticks items={[
                                    'The score and range in plain language, with what is going well.',
                                    'The next range up and the two or three things to work on first.',
                                    'A next step the partner chooses: coaching, a program or a camp.',
                                    'A retest every 6 to 12 months, with the change since the last one.',
                                ]} />
                                <button onClick={() => setShowClutch(true)} className="nt-btn-link mt-5">See a sample Clutch Factor™ report <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></button>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* NTERPRET */}
                <Section id="nterpret" kicker="Output two · NTerpret™" title="How each athlete learns, communicates and competes."
                    body="A profile written for the coach: how the athlete takes in instruction, the feedback they respond to, how they handle an unclear role and how to build trust. Practical guidance for communication and development.">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-6"><CoachingCard /></div>
                        <div className="lg:col-span-6">
                            <Ticks items={[
                                'One read for the head coach, the position coach and the mental performance staff.',
                                'Coaches take a version too, so the dashboard can show how each coach and athlete work together.',
                                'Written in plain language, not clinical terms. Not a diagnostic instrument.',
                            ]} />
                            <button onClick={() => setShowNterpret(true)} className="nt-btn-link mt-6">See a sample NTerpret™ report <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></button>
                        </div>
                    </div>
                </Section>

                {/* ALIGNMENT */}
                <Section id="alignment" kicker="Coach-Player Alignment Index" title="How well each athlete and coach work together."
                    body="Built from both NTerpret™ profiles, the index rates each athlete against each coach on a scale of its own, separate from Clutch Factor™. Combined with the 750 Clutch line, it sorts every roster into four groups.">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 space-y-8">
                            <Scale title="Alignment ranges" tiers={ALIGN_TIERS} />
                            <div>
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">The four groups on the Alignment Matrix</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                                    {QUADRANTS.map(q => (
                                        <div key={q.name} className="bg-white p-5">
                                            <p className="text-ink text-base font-semibold mb-1">{q.name}</p>
                                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gray-brand mb-2">{q.rule}</p>
                                            <p className="text-sm text-gray-brand leading-relaxed">{q.body}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <figure className="lg:col-span-5">
                            <img src="/shots/img-demo/matrix.webp" alt="Alignment Matrix in the dashboard" loading="lazy" className="w-full h-auto block rounded-card border border-line-strong bg-white" />
                            <figcaption className="mt-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand">Alignment Matrix · IMG Academy Football demo</figcaption>
                        </figure>
                    </div>
                </Section>

                {/* NTENT */}
                <Section id="ntent" kicker="In training · NTent" title="Does the athlete believe what they're saying?"
                    body="NTent is the voice model we are training to read whether an athlete actually believes what they are saying. Two athletes can give the same answer. NTent is built to tell them apart.">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <figure className="lg:col-span-7 rounded-card border border-line-strong bg-ink overflow-hidden">
                            <video src="/media/ntent-voice-model.mp4" poster="/media/ntent-voice-model.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block" aria-label="NTent voice model reading the same answer from two sample athletes" />
                            <figcaption className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 border-t border-white/10">Sample athletes · illustrative numbers</figcaption>
                        </figure>
                        <div className="lg:col-span-5">
                            <div className="space-y-5 mb-6">
                                {NTENT_POINTS.map(n => (
                                    <div key={n.title}>
                                        <p className="text-ink font-semibold mb-1">{n.title}</p>
                                        <p className="text-body text-[15px] leading-relaxed">{n.body}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="rounded-card border border-line-strong bg-chip p-5">
                                <p className="nt-kicker mb-2">Where it stands</p>
                                <p className="text-body text-sm leading-relaxed">
                                    In training. It is not part of the score today and we are not quoting an accuracy figure yet. When it
                                    ships, it is designed to run behind the same assessment and the same API, with nothing new for the
                                    athlete to do.
                                </p>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* DASHBOARD */}
                <Section id="dashboard" kicker="The dashboard · NControl" title="Every team, every read, in one place."
                    body="The coach dashboard where all of it lives. Set up for any organization, from one team to every program on a campus.">
                    <figure className="rounded-card border border-line-strong bg-white overflow-hidden mb-8">
                        <video src="/media/ncontrol-tour.mp4" poster="/media/ncontrol-tour.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block bg-chip" />
                    </figure>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-8">
                        {FEATURES.map(f => (
                            <div key={f.title} className="bg-white p-5 flex flex-col">
                                {f.shot && <img src={f.shot} alt={f.title} loading="lazy" className="w-full aspect-[16/10] object-cover object-top rounded-md border border-line mb-4" />}
                                <f.icon size={20} strokeWidth={1.8} className="text-ink mb-3" />
                                <p className="text-ink text-base font-semibold mb-1.5">{f.title}</p>
                                <p className="text-gray-brand text-sm leading-relaxed">{f.body}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-5">
                            <HowieAvatar size={72} live className="mb-4" />
                            <p className="nt-kicker mb-3">Meet Howie, the assistant</p>
                            <p className="text-ink text-2xl font-semibold tracking-tightest mb-3">Ask Howie about any roster in plain language.</p>
                            <p className="text-body text-[15px] leading-relaxed mb-5">
                                Howie answers from the same reads the dashboard shows, scoped to one team and one position room. Live in the
                                coach dashboard today; Howie for athletes and parents is coming next.
                            </p>
                            <a href={IMG_DASHBOARD_URL} className="nt-btn-primary">Open the dashboard <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></a>
                        </div>
                        <div className="lg:col-span-7"><ChatCard /></div>
                    </div>
                </Section>

                {/* WHERE IT GOES */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                    <p className="nt-kicker mb-5">How each partner uses it</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <a href="/" className="rounded-card border border-line-strong bg-white p-7 hover:border-ink transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                                <img src="/NCSA.jpg" alt="NCSA" className="h-9 w-auto rounded-[3px]" />
                                <img src="/IMGacademy+.png" alt="IMG Academy+" className="h-5 w-auto" />
                            </div>
                            <p className="text-ink text-2xl font-semibold tracking-tightest mb-2">NCSA + IMG Academy+</p>
                            <p className="text-body text-[15px] leading-relaxed mb-4">The score on every NCSA profile, the report, and the revenue it feeds.</p>
                            <span className="nt-btn-link">Open <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></span>
                        </a>
                        <a href="/academy" className="rounded-card border border-line-strong bg-white p-7 hover:border-ink transition-colors">
                            <img src="/IMG.png" alt="IMG Academy" className="h-10 w-auto mb-4" />
                            <p className="text-ink text-2xl font-semibold tracking-tightest mb-2">IMG Academy</p>
                            <p className="text-body text-[15px] leading-relaxed mb-4">Rosters, coaching, one assistant across every program, and progress for families.</p>
                            <span className="nt-btn-link">Open <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></span>
                        </a>
                    </div>
                </section>
            </div>

            <footer className="relative z-10 w-full border-t border-line bg-paper">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono text-[11px] text-gray-brand uppercase tracking-[0.16em]">
                    <span>&copy; 2026 NTangible, Inc. - Proposal for IMG Academy</span>
                    <div className="flex flex-wrap gap-5">
                        <a href="/product" className="hover:text-ink">Product</a>
                        <a href="/" className="hover:text-ink">NCSA &amp; IMG Academy+</a>
                        <a href="/academy" className="hover:text-ink">IMG Academy</a>
                        <a href="/research" className="hover:text-ink">Research &amp; team</a>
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

export default ProductPage;
