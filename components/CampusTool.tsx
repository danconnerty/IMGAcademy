import React, { useEffect, useState } from 'react';
import { useInView, HowieAvatar, CountUp } from './Motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

// IMG Academy page: how the campus uses the tool. Rosters, coaching, one assistant across the
// organization, and progress families can follow. Screens are from IMG Academy's demo dashboard.

const Head = ({ n, kicker, title, body }: { n: string; kicker: string; title: string; body: string }) => (
    <div className="max-w-xl">
        <p className="nt-kicker mb-3">{n} &middot; {kicker}</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">{title}</h2>
        <p className="text-lg text-body leading-relaxed mb-6">{body}</p>
    </div>
);
const Ticks = ({ items }: { items: string[] }) => (
    <ul className="space-y-2.5">
        {items.map(t => (
            <li key={t} className="flex gap-3 text-[15px] text-body leading-relaxed"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-1" />{t}</li>
        ))}
    </ul>
);
const Shot = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
    <figure>
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto block rounded-card border border-line-strong bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]" />
        <figcaption className="mt-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand">{caption}</figcaption>
    </figure>
);

// --- 01 ROSTERS ---
export const RostersUse = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="rosters">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
                <Head n="01" kicker="Teams and rosters" title="See every roster by how it handles pressure."
                    body="Every IMG team in one dashboard, set up as IMG Academy. Each player's Clutch Factor™ score sits beside how well they align with the coaches who work with them, so staff can see where a unit is strong and where it needs work." />
                <Ticks items={[
                    'The Team Read after each testing round: the roster\'s strengths, the gaps and where to start.',
                    'The alignment matrix groups players by pressure response and coach alignment.',
                    'The recruit board puts incoming athletes on the same scale before they arrive.',
                ]} />
            </div>
            <div className="lg:col-span-7 space-y-5">
                <Shot src="/shots/img-demo/team-football.webp" alt="IMG Academy Football roster in the NTangible dashboard" caption="IMG Academy Football · current roster" />
                <div className="grid grid-cols-2 gap-5">
                    <Shot src="/shots/img-demo/matrix.webp" alt="Alignment matrix" caption="Alignment matrix" />
                    <Shot src="/shots/img-demo/team-read.webp" alt="Team Read for a testing round" caption="Team Read" />
                </div>
            </div>
        </div>
    </section>
);

// Sample NTerpret coaching read, shared with the product page
export const CoachingCard = () => (
        <div className="rounded-card border border-line-strong bg-white overflow-hidden">
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-line bg-chip/60">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Coaching read &middot; NTerpret&trade;</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand">Sample</span>
            </div>
            <div className="p-5 sm:p-7">
                <p className="text-ink text-xl font-semibold tracking-tightest mb-1">Wide receiver, Class of 2028</p>
                <p className="text-sm text-body leading-relaxed mb-5">Performs best when the role is clear and the coach shows they believe in him.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-5">
                    {[
                        ['How he learns', 'Show it first, then let him do it while you watch.'],
                        ['Feedback', 'Often and specific. Private for corrections.'],
                        ['Under pressure', 'Give a defined role; an unclear one is where he starts to spiral.'],
                        ['Building trust', 'Opens up slowly. Early one-on-one time pays off.'],
                    ].map(([k, v]) => (
                        <div key={k} className="bg-white p-4">
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand mb-1.5">{k}</p>
                            <p className="text-sm text-ink leading-snug">{v}</p>
                        </div>
                    ))}
                </div>
                <div className="rounded-card border border-line bg-chip/40 p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand mb-1.5">Say this</p>
                    <p className="text-sm text-body leading-relaxed">&ldquo;Here is your job on this drive, and I trust you to do it.&rdquo; Not &ldquo;just relax and play.&rdquo;</p>
                </div>
            </div>
        </div>
);

// --- 02 COACHING ---
export const CoachingUse = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="coaching">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2">
                <Head n="02" kicker="Coaching each athlete" title="Know how each athlete wants to be coached."
                    body="NTerpret™ shows how each athlete learns, communicates and approaches competition. Coaches get practical guidance for the conversation before they have it: direct or encouraging, in the moment or after, one-on-one or in front of the group." />
                <Ticks items={[
                    'A coaching read for every player, written for the coach, not the psychologist.',
                    'The position coach and the mental performance staff start from the same read.',
                    'Development plans that point at the two or three things to work on first.',
                ]} />
            </div>
            <div className="lg:col-span-6 lg:order-1">
                <CoachingCard />
            </div>
        </div>
    </section>
);

// --- 03 ONE ASSISTANT ACROSS THE ORGANIZATION ---
export const CHAT: { who: 'coach' | 'nt'; name?: string; text: string }[] = [
    { who: 'coach', name: 'Position coach, Football', text: 'Who in the receiver room is pressing late in games right now?' },
    { who: 'nt', text: 'Two receivers dropped a range since the preseason test, both on late, high-leverage scenarios. Give each a defined role in the two-minute package.' },
    { who: 'coach', name: 'Mental performance staff', text: 'How should we approach the first one?' },
    { who: 'nt', text: 'Direct and one-on-one, after practice rather than on the field. He responds to a clear plan more than encouragement.' },
];
// Howie chat: messages arrive one at a time once the card scrolls into view, with typing dots before each reply.
export const ChatCard = () => {
    const { ref, inView } = useInView<HTMLDivElement>(0.35);
    const [shown, setShown] = useState(0);
    const [typing, setTyping] = useState(false);
    useEffect(() => {
        if (!inView) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(CHAT.length); return; }
        if (shown >= CHAT.length) return;
        const next = CHAT[shown];
        const wait = next.who === 'nt' ? 1300 : 700;
        setTyping(next.who === 'nt');
        const t = setTimeout(() => { setTyping(false); setShown(n => n + 1); }, wait);
        return () => clearTimeout(t);
    }, [inView, shown]);
    return (
        <div ref={ref} className="rounded-card border border-line-strong bg-white overflow-hidden shadow-[0_18px_40px_-28px_rgba(14,14,14,0.35)]">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-chip/60">
                <div className="flex items-center gap-2.5">
                    <HowieAvatar size={34} live />
                    <div>
                        <p className="text-ink text-sm font-semibold leading-tight">Howie</p>
                        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-gray-brand">NTangible assistant &middot; IMG Academy</p>
                    </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand"><Sparkles size={12} strokeWidth={1.8} /> Sample</span>
            </div>
            <div className="p-5 sm:p-6 space-y-4 min-h-[330px]">
                {CHAT.slice(0, shown).map((m, i) => m.who === 'coach' ? (
                    <div key={i} className="flex flex-col items-end nt-pop">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand mb-1">{m.name}</p>
                        <div className="max-w-[82%] bg-ink text-white text-sm leading-relaxed px-4 py-2.5 rounded-2xl rounded-br-sm">{m.text}</div>
                    </div>
                ) : (
                    <div key={i} className="flex items-end gap-2 nt-pop">
                        <HowieAvatar size={28} className="shrink-0" />
                        <div className="max-w-[82%] bg-chip border border-line text-body text-sm leading-relaxed px-4 py-2.5 rounded-2xl rounded-bl-sm">{m.text}</div>
                    </div>
                ))}
                {typing && (
                    <div className="flex items-end gap-2 nt-pop">
                        <HowieAvatar size={28} className="shrink-0" />
                        <div className="nt-typing bg-chip border border-line px-4 py-3.5 rounded-2xl rounded-bl-sm flex gap-1">
                            {[0, 1, 2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-brand inline-block" />)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
export const AssistantUse = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="assistant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4"><HowieAvatar size={56} live /><span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand border border-line-strong bg-white rounded-pill px-2.5 py-1">Meet Howie</span></div>
                <Head n="03" kicker="One channel across IMG" title="Howie puts every coach on the same read."
                    body="Howie is the assistant inside the dashboard. He answers any coach's question about any IMG roster: who is pressing, how to approach a player, which coach in the position room they align with. Head coaches, position coaches and the mental performance staff get the same answer, so the athlete hears one consistent message across the whole organization." />
                <Ticks items={[
                    'Live in the coach dashboard today, across every team IMG sets up.',
                    'Howie stays inside one team and one position room, and never reaches into private details.',
                    'Coming next: Howie for athletes and parents, so the same read reaches the family.',
                ]} />
            </div>
            <div className="lg:col-span-7">
                <ChatCard />
            </div>
        </div>
    </section>
);

// --- 04 PROGRESS FAMILIES CAN SEE ---
const ROUNDS = [
    { when: 'Baseline · Aug 2026', score: 684, tier: 'Average' },
    { when: 'Retest · Feb 2027', score: 731, tier: 'Above Average' },
    { when: 'Next retest · Aug 2027', score: null as number | null, tier: 'Target: Great (750+)' },
];
export const ProgressUse = () => {
    const lo = 600, hi = 800;
    const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="progress">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 lg:order-2">
                    <Head n="04" kicker="Something to show parents" title="Progress families can follow, retest to retest."
                        body="Athletes retest every 6 to 12 months. Each report shows where the athlete started, where they are now and what to work on next, so parents see the development they are paying for in a form they can read." />
                    <Ticks items={[
                        'The same report format at every retest, with the change since the last one.',
                        'Development framing throughout: where the athlete is today and the next step, never a verdict.',
                        'Staff confirm the change in practice and games; the score shows how the athlete answered.',
                    ]} />
                </div>
                <div className="lg:col-span-7 lg:order-1">
                    <div className="rounded-card border border-line-strong bg-white overflow-hidden">
                        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-line bg-chip/60">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Family progress report &middot; Clutch Factor™</p>
                            <img src="/IMG.png" alt="IMG Academy" className="h-7 w-auto object-contain" />
                        </div>
                        <div className="p-5 sm:p-7">
                            <div className="grid grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                                {ROUNDS.map(r => (
                                    <div key={r.when} className="bg-white p-4">
                                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand mb-1.5">{r.when}</p>
                                        <p className={`text-3xl font-semibold tracking-tightest tabular-nums ${r.score ? 'text-ink' : 'text-gray-soft'}`}>{r.score ? <CountUp to={r.score} duration={1100} /> : '—'}</p>
                                        <p className="text-xs text-body">{r.tier}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="relative h-2.5 rounded-full bg-chip border border-line mb-2">
                                <div className="absolute inset-y-0 rounded-r-full bg-ink/10" style={{ left: `${pct(750)}%`, right: 0 }} />
                                <div className="absolute inset-y-0 bg-ink/60 rounded-full nt-grow" style={{ left: `${pct(684)}%`, width: `${pct(731) - pct(684)}%` }} />
                                <div className="absolute -top-1.5 w-1 h-5 rounded-full bg-gray-soft" style={{ left: `calc(${pct(684)}% - 2px)` }} />
                                <div className="absolute -top-1.5 w-1 h-5 rounded-full bg-ink" style={{ left: `calc(${pct(731)}% - 2px)` }} />
                            </div>
                            <div className="relative h-4 mb-6 font-mono text-[10px] text-gray-brand tabular-nums">
                                <span className="absolute left-0">{lo}</span>
                                <span className="absolute -translate-x-1/2" style={{ left: `${pct(684)}%` }}>684</span>
                                <span className="absolute -translate-x-1/2 text-ink" style={{ left: `${pct(731)}%` }}>731</span>
                                <span className="absolute right-0">750 Great &middot; {hi}</span>
                            </div>
                            <div className="rounded-card border border-line bg-chip/40 p-4 flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-1.5">Next step before the August retest</p>
                                    <p className="text-sm text-body leading-relaxed">Keep the reset routine after mistakes. Next: decision speed in the last two minutes. 19 points to Great.</p>
                                </div>
                                <ArrowRight size={18} strokeWidth={1.8} className="text-ink shrink-0 mt-1" />
                            </div>
                            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand">Sample report. Names and scores are illustrative.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
