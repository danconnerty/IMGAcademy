import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Eye, Flame, Check, FileText, TrendingUp, Repeat, Users } from 'lucide-react';
import { useInView } from './Motion';

// NTerpret, explained with the same two sample athletes the dashboard's player comparison uses.

const DIMS = [
    { icon: MessageCircle, key: 'comm', name: 'Communication Style', q: 'How do they take feedback and hard news?' },
    { icon: Eye, key: 'learn', name: 'Learning Style', q: 'How does a new skill stick?' },
    { icon: Flame, key: 'drive', name: 'Motivational Anchor', q: 'What gets their best effort?' },
] as const;

const ATHLETES = [
    {
        name: 'Maya', initial: 'M', meta: 'Guard · Junior',
        line: 'Wants the bottom line, the film, and something on the line.',
        comm: { type: 'Direct', read: 'Values clarity and efficiency. Speaks candidly and expects the same.', act: 'Be concise. Focus on what and when. Give clear, bottom-line instructions.' },
        learn: { type: 'Visual', read: 'Learns best by seeing. Needs the picture of success.', act: 'Use video, diagrams and demonstrations. Show, don\'t just tell.' },
        drive: { type: 'Competitive Edge', read: 'Driven by winning, ranking and beating opponents.', act: 'Gamify practice. Use leaderboards. Put something on the line.' },
        say: 'You missed the rotation twice. Here is the clip. Fix it and the minutes are yours.',
    },
    {
        name: 'Carole', initial: 'C', meta: 'Guard · Junior',
        line: 'Plays for the group, learns through reps, and responds to a warm voice.',
        comm: { type: 'Supportive', read: 'Values tone, reassurance and connection. Dislikes harsh criticism.', act: 'Start with the positive. Use a warm tone. Make it clear the feedback is for her support.' },
        learn: { type: 'Kinesthetic', read: 'Learns best by doing. Needs physical reps and muscle memory.', act: 'Prioritize reps and walkthroughs. Keep her moving; keep lectures short.' },
        drive: { type: 'Team Commitment', read: 'Driven by belonging, loyalty and not letting the team down.', act: 'Tie her role to the team\'s success. Use partner drills.' },
        say: 'The group needs you on that rotation. Let\'s walk it through together, twice, right now.',
    },
] as const;

const REPORT = [
    { icon: FileText, title: 'Summary insights', body: 'The athlete in a paragraph, in their own words where it matters.' },
    { icon: TrendingUp, title: 'Growth areas', body: 'The two things to work on first, and why.' },
    { icon: Repeat, title: 'Routines', body: 'Pre-game, post-game and practice routines built from the profile.' },
    { icon: Users, title: 'Performance Playbook', body: 'Applied notes for the coach and the support circle around the athlete.' },
];

const DUR = 7000;

export const NTerpretExplainer = ({ onSample }: { onSample: () => void }) => {
    const [i, setI] = useState(0);
    const [auto, setAuto] = useState(true);
    const { ref, inView } = useInView<HTMLDivElement>(0.3);
    useEffect(() => {
        if (!auto || !inView) return;
        const t = setInterval(() => setI(v => (v + 1) % ATHLETES.length), DUR);
        return () => clearInterval(t);
    }, [auto, inView]);
    const a = ATHLETES[i];

    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-28 scroll-mt-20" id="nterpret">
            <div className="mb-10 max-w-3xl">
                <p className="nt-kicker mb-3">Output two &middot; NTerpret&trade;</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">Each athlete&rsquo;s instruction manual.</h2>
                <p className="text-lg text-body leading-relaxed">How they learn, what drives them and how they take hard news. Practical guidance staff can use the same day, from the same 15-minute sitting.</p>
            </div>

            {/* THREE DIMENSIONS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-6">
                {DIMS.map((d, k) => (
                    <div key={d.key} className="bg-white p-6">
                        <div className="flex items-center justify-between mb-5">
                            <span className="w-11 h-11 rounded-full bg-ink text-white flex items-center justify-center"><d.icon size={19} strokeWidth={1.8} /></span>
                            <span className="font-mono text-[11px] text-gray-brand">0{k + 1}</span>
                        </div>
                        <p className="text-ink text-xl font-semibold tracking-tightest mb-1.5">{d.name}</p>
                        <p className="text-body text-[15px] leading-relaxed mb-4">{d.q}</p>
                        <div className="flex flex-wrap gap-2">
                            {ATHLETES.map((x, j) => (
                                <span key={x.name} className={`inline-flex items-center px-2.5 py-1 rounded-pill border font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-500 ${j === i ? 'bg-ink text-white border-ink' : 'bg-chip text-gray-brand border-line-strong'}`}>{x[d.key].type}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* TWO ATHLETES */}
            <div ref={ref} className="rounded-card border border-ink overflow-hidden mb-6" onMouseEnter={() => setAuto(false)}>
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-white border-b border-line-strong">
                    <div>
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">Same team, same position, same mistake</p>
                        <p className="text-ink text-lg sm:text-xl font-semibold tracking-tightest">Two athletes. Two different conversations.</p>
                    </div>
                    <div className="inline-flex p-1 rounded-pill bg-chip border border-line-strong" role="tablist" aria-label="Sample athlete">
                        {ATHLETES.map((x, j) => (
                            <button key={x.name} role="tab" aria-selected={j === i} onClick={() => { setI(j); setAuto(false); }}
                                className={`relative px-4 py-1.5 rounded-pill text-sm font-semibold transition-colors ${j === i ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}>{x.name}</button>
                        ))}
                    </div>
                </div>
                <div className="h-0.5 bg-chip">{auto && inView && <div key={i} className="h-full bg-ink nt-story-progress" style={{ animationDuration: `${DUR}ms` }} />}</div>

                <div key={a.name} className="grid grid-cols-1 lg:grid-cols-12 nt-story-in">
                    <div className="lg:col-span-7 bg-white p-5 sm:p-7">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-14 h-14 rounded-full bg-chip border border-line-strong flex items-center justify-center text-ink text-xl font-semibold">{a.initial}</span>
                            <div>
                                <p className="text-ink text-2xl font-semibold tracking-tightest leading-none mb-1">{a.name} <span className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-gray-brand ml-1">{a.meta}</span></p>
                                <p className="text-body text-[15px] italic">&ldquo;{a.line}&rdquo;</p>
                            </div>
                        </div>
                        <div className="divide-y divide-line-strong border-y border-line-strong">
                            {DIMS.map(d => (
                                <div key={d.key} className="py-4 grid grid-cols-[2.25rem_1fr] gap-4 items-start">
                                    <span className="w-9 h-9 rounded-full border border-line-strong flex items-center justify-center text-ink"><d.icon size={16} strokeWidth={1.8} /></span>
                                    <div>
                                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-gray-brand mb-0.5">{d.name}</p>
                                        <p className="text-ink text-lg font-semibold tracking-tightest leading-tight mb-1">{a[d.key].type}</p>
                                        <p className="text-body text-sm leading-relaxed">{a[d.key].read}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-brand mt-4">Sample athletes from the dashboard&rsquo;s player comparison</p>
                    </div>
                    <div className="lg:col-span-5 bg-ink p-5 sm:p-7 flex flex-col">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/60 mb-4">What the coach does</p>
                        <ul className="space-y-3.5 mb-6">
                            {DIMS.map(d => (
                                <li key={d.key} className="flex gap-3 text-[15px] text-white/85 leading-relaxed"><Check size={17} strokeWidth={2} className="text-white shrink-0 mt-1" />{a[d.key].act}</li>
                            ))}
                        </ul>
                        <div className="mt-auto rounded-card bg-white/[0.07] border border-white/15 p-4">
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 mb-2">So the conversation sounds like</p>
                            <p className="text-white text-[17px] font-semibold leading-snug tracking-tight">&ldquo;{a.say}&rdquo;</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* IN THE REPORT + IN THE DASHBOARD */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-card border border-line-strong bg-white p-6 flex flex-col">
                    <p className="nt-kicker mb-5">What is in every report</p>
                    <div className="space-y-4 mb-5">
                        {REPORT.map(r => (
                            <div key={r.title} className="flex gap-3.5">
                                <r.icon size={18} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-ink font-semibold leading-tight mb-0.5">{r.title}</p>
                                    <p className="text-body text-sm leading-relaxed">{r.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-[13px] text-gray-brand leading-relaxed mb-5">Written in plain language for coaches, athletes and families. Not a diagnostic instrument.</p>
                    <button onClick={onSample} className="nt-btn-primary self-start mt-auto">See a sample NTerpret&trade; report <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" /></button>
                </div>
                <figure className="lg:col-span-7 rounded-card border border-line-strong bg-white overflow-hidden flex flex-col">
                    <video src="/media/nterpret-loop.mp4" poster="/media/nterpret-loop.jpg" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block bg-chip" aria-label="NTerpret player comparison in the coach dashboard" />
                    <figcaption className="px-5 py-4 border-t border-line mt-auto">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-1">In the dashboard &middot; sample athletes</p>
                        <p className="text-body text-sm leading-relaxed">Any two players side by side, so the position coach and the mental performance staff start from the same read.</p>
                    </figcaption>
                </figure>
            </div>

            <blockquote className="mt-6 rounded-card border border-line-strong bg-chip p-6 sm:p-7">
                <p className="text-ink text-xl sm:text-2xl font-semibold tracking-tightest leading-snug mb-3">&ldquo;&hellip;when you have information on a kid&hellip; he needs a different voice&hellip;&rdquo;</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand">Chris Rojas &middot; Associate Head Coach, Hofstra Baseball &middot; <a href="https://ntangible.co/stories/hofstra-baseball/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-ink">Read the story</a></p>
            </blockquote>
        </section>
    );
};
