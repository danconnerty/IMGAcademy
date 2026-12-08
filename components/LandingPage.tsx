
import React, { useState, useEffect, useRef } from 'react';
import {
    Activity, Brain, ArrowRight, Check, X, FileText, Target,
} from 'lucide-react';
import { ViewType } from '../types';
import { preloadDashboard } from '../App';
import { TestDriveModal } from './TestDriveModal';
import ClutchAssessment from './ClutchAssessment';
import NTerpretAssessment from './NTerpretAssessment';
import TrustedTeams from './TrustedTeams';

interface LandingPageProps {
  onEnter: (orgName: string, initialView?: ViewType) => void;
}

// --- CO-BRANDED LOGO ---
export const Logo = ({ className = "", size = "normal" }: { className?: string, size?: "small" | "normal" }) => {
    const imgHeight = size === "small" ? "h-7" : "h-9";
    const ntHeight = size === "small" ? "h-3.5" : "h-4";

    return (
        <div className={`flex items-center gap-2.5 select-none ${className}`}>
            <img src="/NTangiblelogowhite.PNG" alt="NTangible" className={`${ntHeight} w-auto object-contain [filter:invert(1)]`} />
            <span className="text-gray-soft text-lg font-light leading-none">&times;</span>
            <img
                src="/IMG.png"
                alt="IMG Academy"
                className={`${imgHeight} w-auto object-contain`}
            />
        </div>
    );
};

// --- IMG ACADEMY DASHBOARD (the NTangible Team Demo, served at /dashboard/ by vercel.json) ---
// ?org=IMG Academy switches the Team Demo to IMG Academy's teams; ?back=/ adds "Exit demo".
const dashboardUrl = (hash = '') =>
    `/dashboard/?${new URLSearchParams({ org: 'IMG Academy', sport: 'football', gender: 'men', back: '/' }).toString()}${hash}`;
export const IMG_DASHBOARD_URL = dashboardUrl();

// --- SWITCH BETWEEN THE TWO PROPOSALS ---
export const PageSwitch = ({ current }: { current: 'ncsa' | 'academy' }) => (
    <div className="inline-flex p-1 rounded-pill border border-line-strong bg-white">
        {([['ncsa', '/', 'NCSA + Academy+'], ['academy', '/academy', 'IMG Academy campus']] as const).map(([k, href, label]) => (
            <a key={k} href={href}
                className={`px-3 sm:px-3.5 py-1.5 rounded-pill text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ease-nt ${current === k ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}>
                {label}
            </a>
        ))}
    </div>
);

// --- BOOKING MODAL ---
export const BookingModal = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-ink/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="w-full max-w-5xl h-[85vh] bg-white border border-line-strong rounded-card relative shadow-lift overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-line flex justify-between items-center bg-white">
                <h2 className="text-xl font-semibold tracking-tightest text-ink">Continue the conversation</h2>
                <button onClick={onClose} className="text-gray-brand hover:text-ink transition-colors">
                    <X size={24} strokeWidth={1.8} />
                </button>
            </div>
            <div className="w-full h-full bg-white">
                <iframe
                    src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3LjW05Oh31wfOjM-RObbAZ1bJvyab8zIrcm9zamfhpeK31Z9qIhp7FYDr-oKFLwkJqxrxYbzva"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    title="Schedule Integration Call"
                    className="w-full h-full"
                ></iframe>
            </div>
        </div>
    </div>
);

// --- SAMPLE REPORT MODAL ---
const SampleReportModal = ({ onClose, onViewClutch, onViewNterpret }: { onClose: () => void, onViewClutch: () => void, onViewNterpret: () => void }) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-ink/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="w-full max-w-lg bg-white border border-line-strong rounded-card relative shadow-lift overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-line flex justify-between items-center bg-white">
                <h2 className="text-xl font-semibold tracking-tightest text-ink">Inside the profile</h2>
                <button onClick={onClose} className="text-gray-brand hover:text-ink transition-colors">
                    <X size={24} strokeWidth={1.8} />
                </button>
            </div>
            <div className="p-6 space-y-4">
                <button
                    onClick={onViewClutch}
                    className="w-full group relative p-6 bg-white hover:bg-chip border border-line-strong hover:border-ink rounded-card transition-all text-left"
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-card text-ink">
                                <Activity size={20} strokeWidth={1.8} />
                            </div>
                            <h3 className="text-lg font-semibold tracking-tightest text-ink">Clutch Factor™ assessment</h3>
                        </div>
                        <ArrowRight size={18} strokeWidth={1.8} className="text-gray-soft group-hover:text-ink group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-body pl-[52px]">
                        See a sample report - how an athlete handles pressure when the game is on the line.
                    </p>
                </button>

                <button
                    onClick={onViewNterpret}
                    className="w-full group relative p-6 bg-white hover:bg-chip border border-line-strong hover:border-ink rounded-card transition-all text-left"
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-card text-ink">
                                <Brain size={20} strokeWidth={1.8} />
                            </div>
                            <h3 className="text-lg font-semibold tracking-tightest text-ink">NTerpret™ Mental Scouting Report</h3>
                        </div>
                        <ArrowRight size={18} strokeWidth={1.8} className="text-gray-soft group-hover:text-ink group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-body pl-[52px]">
                        Explore a sample profile - learning style, motivation, and how to coach the athlete.
                    </p>
                </button>
            </div>
        </div>
    </div>
);

// --- ECONOMICS: THE NCSA MODEL ---
// NTangible's margin comes out of every paid package (NCSA decides whether to change its prices).
// Three silos, kept separate: NCSA, IMG Academy+ and IMG Academy's campus.
// NCSA: an optional $29 add-on on free profiles (NTangible nets the wholesale rate, NCSA keeps the rest).
// IMG Academy+: athletes scoring below Great are offered mental performance coaching.
// Campus: tested at no cost while the NCSA integration runs. No revenue line.
type VolumeTier = { min: number; max: number; price: number; label: string };

// NTangible wholesale per active paid member, per year (one assessment a year included)
const VOLUME_TIERS: VolumeTier[] = [
    { min: 0,       max: 100_000,  price: 10,  label: 'Entry' },
    { min: 100_000, max: 250_000,  price: 8.5, label: 'Scale' },
    { min: 250_000, max: Infinity, price: 7.5, label: 'Platform' },
];

const tierForVolume = (v: number): VolumeTier =>
    VOLUME_TIERS.find(t => v >= t.min && v < t.max) ?? VOLUME_TIERS[VOLUME_TIERS.length - 1];

// NCSA today, per NCSA on our last call: 375,000 active paid members, 4.5M profiles
const NCSA_PAID = 375_000;
const NCSA_PROFILES = 4_500_000;

type ModelInputs = {
    paid: number; profiles: number; addonUptakePct: number; addonRetail: number; addonWholesale: number;
    belowGreatPct: number; aplusUptakePct: number; packagePrice: number;
};
const DEFAULT_INPUTS: ModelInputs = {
    paid: NCSA_PAID, profiles: NCSA_PROFILES, addonUptakePct: 2, addonRetail: 29, addonWholesale: 19,
    belowGreatPct: 77, aplusUptakePct: 3, packagePrice: 799,
};

const ncsaModel = (i: ModelInputs) => {
    const tier = tierForVolume(i.paid);
    const freeProfiles = Math.max(0, i.profiles - i.paid);
    const addonBuyers = freeProfiles * (i.addonUptakePct / 100);
    const tested = i.paid + addonBuyers;
    const belowGreat = tested * (i.belowGreatPct / 100);
    const aplusFamilies = belowGreat * (i.aplusUptakePct / 100);
    // IMG Academy+ Personal Coach: entry package is 6 x 40-minute sessions for $799 (imgacademy.com/personal-coach)
    const perFamily = i.packagePrice;
    const aplusRevenue = aplusFamilies * perFamily;
    const addonKeep = addonBuyers * Math.max(0, i.addonRetail - i.addonWholesale);
    const bundledCost = i.paid * tier.price;
    // NCSA's own line: add-on revenue it keeps, less the assessment included in paid packages
    const ncsaNet = addonKeep - bundledCost;
    // Add-on uptake among free profiles at which NCSA's add-on share alone covers the included assessment
    const keepPer = Math.max(0, i.addonRetail - i.addonWholesale);
    const addonCoverPct = freeProfiles > 0 && keepPer > 0 ? (bundledCost / (freeProfiles * keepPer)) * 100 : 0;
    return { tier, freeProfiles, addonBuyers, tested, belowGreat, aplusFamilies, aplusRevenue, addonKeep, bundledCost, ncsaNet, addonCoverPct };
};

const fmtUsd = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
const fmtShort = (n: number) => {
    const a = Math.abs(n), sign = n < 0 ? '-' : '';
    return a >= 1_000_000 ? `${sign}$${(a / 1_000_000).toFixed(1)}M` : `${sign}$${Math.round(a / 1000).toLocaleString('en-US')}K`;
};
const fmtCount = (n: number) => Math.round(n).toLocaleString('en-US');

const NumField = ({ label, value, onChange, step = 1, min = 0, max }: { label: string; value: number; onChange: (n: number) => void; step?: number; min?: number; max?: number }) => (
    <label className="flex flex-col gap-1">
        <span className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.16em]">{label}</span>
        <input
            type="number" min={min} max={max} step={step} value={value}
            onChange={(e) => {
                const v = parseFloat(e.target.value || '0');
                onChange(Math.max(min, max !== undefined ? Math.min(max, v) : v));
            }}
            className="bg-transparent border-0 border-b border-line-strong px-0 py-2 text-right text-sm font-semibold text-ink tabular-nums focus:outline-none focus:border-ink"
        />
    </label>
);

const PricingCalculator = () => {
    const [inp, setInp] = useState<ModelInputs>(DEFAULT_INPUTS);
    const [showAdvanced, setShowAdvanced] = useState(false);
    const set = (k: keyof ModelInputs) => (n: number) => setInp(prev => ({ ...prev, [k]: Number.isFinite(n) ? n : 0 }));
    const m = ncsaModel(inp);
    const fmtMoney = (n: number) => Number.isInteger(n) ? `${n}` : n.toFixed(2);
    const fmtCompact = (n: number) => n >= 1_000_000 ? `${n / 1_000_000}M` : n >= 1000 ? `${(n / 1000).toLocaleString('en-US')}K` : `${n}`;
    const fmtRange = (t: VolumeTier) => t.max === Infinity ? `${fmtCompact(t.min)}+` : `${fmtCompact(t.min)}–${fmtCompact(t.max)}`;

    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32 scroll-mt-20" id="economics">
            <div className="mb-12 sm:mb-16 max-w-2xl">
                <p className="nt-kicker mb-3">The economics</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                    Run the numbers yourself. Every input is editable.
                </h2>
                <p className="text-lg text-body leading-relaxed">
                    NCSA carries the integration: our margin comes out of every paid package, at a wholesale rate that
                    drops with volume, and NCSA keeps its share of the $29 add-on on free profiles. IMG Academy+ gets
                    the coaching leads at no cost. IMG Academy's campus is tested at no cost while NCSA is live.
                </p>
            </div>

            {/* Wholesale tiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-10">
                {VOLUME_TIERS.map((t) => (
                    <div key={t.label} className={`bg-white p-6 sm:p-7 flex flex-col ${t.label === m.tier.label ? 'ring-1 ring-inset ring-ink' : ''}`}>
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-ink mb-3">{t.label}{t.label === m.tier.label ? ' · NCSA today' : ''}</p>
                        <p className="text-sm text-gray-brand tabular-nums mb-4">{fmtRange(t)} paid members</p>
                        <p className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest tabular-nums mb-1">${fmtMoney(t.price)}</p>
                        <p className="text-xs text-gray-brand">wholesale per paid member / year, one assessment included</p>
                    </div>
                ))}
            </div>

            {/* The live model */}
            <div className="bg-white border border-line-strong rounded-card p-6 sm:p-10 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong rounded-card overflow-hidden mb-8 border border-line-strong">
                    {/* Silo 1: NCSA */}
                    <div className="bg-white p-6 sm:p-7 flex flex-col">
                        <img src="/NCSA.jpg" alt="NCSA" className="h-7 w-auto object-contain self-start mb-4" />
                        <p className="nt-kicker mb-4">Channel 1 &middot; NCSA</p>
                        <div className="space-y-3 text-sm tabular-nums mb-4">
                            <div className="flex justify-between gap-3"><span className="text-body">$29 add-on, NCSA's share</span><span className="font-semibold text-ink">+{fmtShort(m.addonKeep)}</span></div>
                            <div className="flex justify-between gap-3"><span className="text-body">Our margin, from paid packages</span><span className="font-semibold text-ink">{fmtShort(m.bundledCost)}</span></div>
                            <div className="flex justify-between gap-3 pt-3 border-t border-line"><span className="text-ink font-semibold">Covered at</span><span className="font-semibold text-ink">${(m.tier.price / 12).toFixed(2)} / member / mo</span></div>
                        </div>
                        <p className="text-[12px] text-gray-brand leading-relaxed tabular-nums mt-auto">
                            {fmtCount(m.addonBuyers)} free profiles buy the add-on; NCSA keeps ${fmtMoney(inp.addonRetail - inp.addonWholesale)} of each ${inp.addonRetail}.
                            {' '}{fmtCount(inp.paid)} paid members at ${fmtMoney(m.tier.price)} wholesale.
                        </p>
                    </div>
                    {/* Silo 2: IMG Academy+ */}
                    <div className="bg-white p-6 sm:p-7 flex flex-col">
                        <img src="/IMGacademy+.png" alt="IMG Academy+" className="h-7 w-auto object-contain self-start mb-4" />
                        <p className="nt-kicker mb-4">Channel 2 &middot; IMG Academy+</p>
                        <p className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest tabular-nums mb-1">{fmtShort(m.aplusRevenue)}</p>
                        <p className="text-[11px] text-gray-brand mb-4">coaching revenue / year &middot; cost to Academy+: $0</p>
                        <p className="text-[12px] text-gray-brand leading-relaxed tabular-nums mt-auto">
                            {fmtCount(m.belowGreat)} athletes below Great, each offered coaching with their report &middot; {fmtCount(m.aplusFamilies)} families buy IMG's entry Personal Coach package: 6 sessions, ${fmtCount(inp.packagePrice)}.
                        </p>
                    </div>
                    {/* Silo 3: IMG Academy campus */}
                    <div className="bg-white p-6 sm:p-7 flex flex-col">
                        <img src="/IMG.png" alt="IMG Academy" className="h-7 w-auto object-contain self-start mb-4" />
                        <p className="nt-kicker mb-4">Channel 3 &middot; IMG Academy campus</p>
                        <p className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest tabular-nums mb-1">$0</p>
                        <p className="text-[11px] text-gray-brand mb-4">cost to the campus, while NCSA is live</p>
                        <p className="text-[12px] text-gray-brand leading-relaxed mt-auto">
                            Every IMG program tested, the coach and mental performance dashboard, and a study co-authored by IMG's staff. Included with the NCSA integration; not a revenue line.
                        </p>
                    </div>
                </div>

                <div className="rounded-card border border-line-strong bg-chip/50 p-5 sm:p-6 mb-8">
                    <p className="text-sm text-body leading-relaxed">
                        <span className="font-semibold text-ink">How NCSA covers its line.</span>{' '}
                        The included assessment costs NCSA ${fmtMoney(m.tier.price)} per paid member a year
                        (${(m.tier.price / 12).toFixed(2)} a month). NCSA can absorb it, move package prices, or let the add-on
                        carry it: NCSA's add-on share alone covers the whole cost once <span className="font-semibold text-ink tabular-nums">{m.addonCoverPct.toFixed(1)}%</span> of
                        free profiles buy it, before any free profile that upgrades to a paid package.
                    </p>
                </div>

                <div>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-3 gap-3 sm:gap-4">
                        <label className="text-sm font-medium text-body">
                            Active paid NCSA members
                            <span className="ml-2 text-ink font-mono font-medium uppercase tracking-[0.16em] text-[11px]">
                                {m.tier.label} &middot; ${fmtMoney(m.tier.price)} / yr
                            </span>
                        </label>
                        <input
                            type="number" min={0} max={1_000_000} value={inp.paid}
                            onChange={(e) => set('paid')(Math.min(1_000_000, parseInt(e.target.value || '0', 10)))}
                            className="w-full sm:w-44 bg-transparent border-0 border-b border-line-strong px-0 py-2 text-right text-xl sm:text-2xl font-semibold text-ink tracking-tightest tabular-nums focus:outline-none focus:border-ink"
                        />
                    </div>
                    <input
                        type="range" min={0} max={1_000_000} step={5000} value={inp.paid}
                        onChange={(e) => set('paid')(parseInt(e.target.value, 10))}
                        className="nt-range w-full"
                    />
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                        {[100_000, 250_000, NCSA_PAID, 500_000, 1_000_000].map(n => (
                            <button
                                key={n}
                                onClick={() => set('paid')(n)}
                                className={`px-3.5 py-1.5 rounded-pill border font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-150 ease-nt tabular-nums ${
                                    inp.paid === n ? 'bg-ink text-white border-ink' : 'bg-white text-body border-line-strong hover:border-ink hover:text-ink'
                                }`}
                            >
                                {n === NCSA_PAID ? '375K · today' : fmtCompact(n)}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="text-[12px] text-gray-brand leading-relaxed mt-6 pt-5 border-t border-line">
                    Only IMG's entry Personal Coach package is modeled (6 sessions, $799; larger packages run to 24
                    sessions for $2,599). Essentials ($120 a year), IMG Academy camps, and an optional second assessment
                    at six months with a second Academy+ offer are upside on top. Elevate academy licenses are on the Elevate tab. Settlement is
                    monthly on completed assessments.
                </p>
            </div>

            {/* ASSUMPTIONS */}
            <div className="bg-white border border-line-strong rounded-card p-5 sm:p-6">
                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="font-mono text-[11px] font-medium text-gray-brand hover:text-ink uppercase tracking-[0.16em] transition-colors flex items-center gap-2"
                >
                    <span>{showAdvanced ? '−' : '+'}</span> Assumptions behind the model
                </button>
                {!showAdvanced && (
                    <p className="text-[11px] text-gray-brand mt-2 leading-relaxed">
                        {fmtCount(inp.profiles)} total profiles &middot; {inp.addonUptakePct}% of free profiles buy the ${inp.addonRetail} add-on
                        (NTangible nets ${inp.addonWholesale}, NCSA keeps the rest) &middot; {inp.belowGreatPct}% of athletes score below Great &middot; {inp.aplusUptakePct}% of
                        them buy a ${fmtCount(inp.packagePrice)} Personal Coach package (6 sessions).
                    </p>
                )}
                {showAdvanced && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <NumField label="Total profiles" value={inp.profiles} onChange={set('profiles')} step={100_000} />
                        <NumField label="Add-on uptake %" value={inp.addonUptakePct} onChange={set('addonUptakePct')} step={0.5} max={100} />
                        <NumField label="Add-on retail $" value={inp.addonRetail} onChange={set('addonRetail')} />
                        <NumField label="NTangible net $" value={inp.addonWholesale} onChange={set('addonWholesale')} />
                        <NumField label="Below Great %" value={inp.belowGreatPct} onChange={set('belowGreatPct')} max={100} />
                        <NumField label="A+ uptake %" value={inp.aplusUptakePct} onChange={set('aplusUptakePct')} step={0.5} max={100} />
                        <NumField label="Coach package $" value={inp.packagePrice} onChange={set('packagePrice')} step={50} />
                    </div>
                )}
            </div>
        </section>
    );
};

// --- IMG ACADEMY DIGITAL SURFACES ---
const SURFACES: { name: string; blurb: string; logo?: string; motion: 'testing' | 'distribution' | 'funnel' }[] = [
    { name: 'NCSA', motion: 'testing', blurb: 'One assessment a year in every paid package, on the profile and in the coach view. A $29 add-on button on every free profile.', logo: '/NCSA.jpg' },
    { name: 'SportsRecruits', motion: 'testing', blurb: 'The same integration extends across SportsRecruits’ club and high school audience. More volume moves NCSA down the wholesale tiers.', logo: '/Sportsrecruits.png' },
    { name: 'Elevate by IMG Academy', motion: 'distribution', blurb: 'Bundled into every Elevate academy license. Every athlete at every partner school gets an NCSA profile and a sport-specific assessment - the B2B distribution play that opens the TAM.', logo: '/IMGElevate.png' },
    { name: 'IMG Academy+', motion: 'funnel', blurb: 'Every athlete below Great gets an offer of Academy+ coaching with their report. Warm, scored leads for IMG\'s mental performance coaches, at no added outreach cost.', logo: '/IMGacademy+.png' },
];

const PartnerProperties = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
        <div className="mb-10 sm:mb-12 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
                <img src="/IMG.png" alt="IMG Academy" className="h-7 w-auto object-contain" />
                <p className="nt-kicker">02 &middot; How it integrates</p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                Four surfaces. One integration.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                Sport-specific testing across NCSA and SportsRecruits. Bundled into Elevate academy licenses
                for B2B distribution. A lead engine for IMG Academy+ coaching.
                One integration, one new SKU: the $29 add-on.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-5">
            {SURFACES.map((s) => {
                const motionLabel =
                    s.motion === 'testing' ? 'Testing layer' :
                    s.motion === 'distribution' ? 'B2B distribution' :
                    'Lead engine';
                return (
                    <div key={s.name} className="bg-white p-5 sm:p-7 flex flex-col">
                        {s.logo && (
                            <div className="h-9 mb-4 flex items-center">
                                <img
                                    src={s.logo}
                                    alt={`${s.name} logo`}
                                    className="max-h-9 w-auto object-contain"
                                />
                            </div>
                        )}
                        <span className="self-start inline-flex items-center px-2 py-0.5 rounded-pill border border-line-strong bg-chip font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-3">
                            {motionLabel}
                        </span>
                        <p className="text-ink text-base font-semibold mb-2">{s.name}</p>
                        <p className="text-gray-brand text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: s.blurb }} />
                    </div>
                );
            })}
        </div>

        {/* Bonus inclusion strip - free on-campus access for IMG's own programs */}
        <div className="rounded-card border border-line-strong bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="shrink-0">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-pill border border-line-strong bg-chip">
                    <span className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">Bonus &middot; Included</span>
                </span>
            </div>
            <p className="text-sm sm:text-base text-body leading-relaxed flex-1">
                <span className="font-semibold text-ink">On-campus assessment access, included with the integration</span>{' '}
                <span className="text-body">for IMG's boarding students and other people on campus. Same instruments, same dashboard - no extra cost, no separate SOW, once NCSA is live.</span>
            </p>
            <a href="/academy" className="nt-btn-link shrink-0">The campus proposal <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
        </div>
    </section>
);

// --- ASSESSMENT SHOWCASE (compact two-up: NTerpret + Clutch Factor) ---
export const AssessmentShowcase: React.FC<{ onViewNterpret: () => void; onViewClutch: () => void; kicker?: string }> = ({ onViewNterpret, onViewClutch, kicker = '01 · The product' }) => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
        <div className="mb-8 sm:mb-10 max-w-2xl">
            <p className="nt-kicker mb-3">{kicker}</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                Two reports. One complete profile.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                Athletes take the NTangible assessment on their own phone in about 15 minutes. They respond to game
                situations and pressure scenarios, usually by talking through what they would do and why, with typing
                available instead. A scoring model developed with NTangible's psychologists reads those answers and
                returns two outputs: the Clutch Factor™ score from 1 to 1000, and the NTerpret™ profile of how the
                athlete learns, communicates and approaches competition. There is no hardware, wearable or scan.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            {/* NTerpret */}
            <div className="bg-white flex flex-col sm:flex-row items-stretch">
                <div className="relative shrink-0 w-full sm:w-44 md:w-48 lg:w-52 flex items-end justify-center overflow-hidden bg-chip min-h-[200px] sm:min-h-0">
                    <img
                        src="/NterpretMobile.png"
                        alt="NTerpret Mental Scouting Report on mobile"
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 max-h-[280px] sm:max-h-[340px] w-auto object-contain"
                    />
                </div>
                <div className="flex-1 p-5 sm:p-6 flex flex-col">
                    <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.2em] mb-2">NTerpret<sup className="text-[8px] tracking-normal ml-0.5">&trade;</sup></p>
                    <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest mb-2">Mental Scouting Report</h3>
                    <p className="text-sm text-body leading-relaxed mb-4">
                        The complete cognitive profile - how each athlete learns, leads, communicates, and competes.
                    </p>
                    <button
                        onClick={onViewNterpret}
                        className="nt-btn-ghost self-start !py-2 !px-4 !text-sm"
                    >
                        <FileText size={14} strokeWidth={1.8} /> View sample report
                    </button>
                </div>
            </div>

            {/* Clutch Factor */}
            <div className="bg-white flex flex-col sm:flex-row items-stretch">
                <div className="relative shrink-0 w-full sm:w-44 md:w-48 lg:w-52 flex items-end justify-center overflow-hidden bg-chip min-h-[200px] sm:min-h-0">
                    <img
                        src="/ClutchMobile.png"
                        alt="Clutch Factor Assessment on mobile"
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 max-h-[280px] sm:max-h-[340px] w-auto object-contain"
                    />
                </div>
                <div className="flex-1 p-5 sm:p-6 flex flex-col">
                    <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.2em] mb-2">Clutch Factor<sup className="text-[8px] tracking-normal ml-0.5">&trade;</sup></p>
                    <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest mb-2">Clutch Factor assessment</h3>
                    <p className="text-sm text-body leading-relaxed mb-4">
                        A standardized score that quantifies how an athlete responds when the game is on the line.
                    </p>
                    <button
                        onClick={onViewClutch}
                        className="nt-btn-ghost self-start !py-2 !px-4 !text-sm"
                    >
                        <FileText size={14} strokeWidth={1.8} /> View sample report
                    </button>
                </div>
            </div>
        </div>
    </section>
);

// --- THE RESEARCH (shared by both proposals) ---
// Every number below is published, with its sample. Sources: ntangible.co/research and the claims guardrail.
// Unpublished work (the NIL white paper, the peer-review manuscript) is described by stage only, with no findings.
const LINK = { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' } as const;

const BASEBALL_FINDINGS: { big: string; label: string; body: string; n: string; href: string }[] = [
    {
        big: '761 vs 710', label: 'The Draft Signal · August 2026',
        body: 'At least 28 assessed athletes signed professional contracts out of the 2025 and 2026 MLB Drafts. The 12 measured in their draft year averaged 761, against 710 for every baseball player in NTangible\'s directory. Twelve is a small group, and the paper says so. It is not a draft-prediction model.',
        n: 'n = 12 in draft year · 1,299 comparison', href: 'https://ntangible.co/whitepapers/NTangible-The-Draft-Signal-August-2026.pdf',
    },
    {
        big: '19 of 25', label: 'Stability on retest · The Draft Signal',
        body: 'Of the athletes who scored Great and were retested, 19 of 25 (76%) held the Great band on the retest.',
        n: 'n = 25 retested', href: 'https://ntangible.co/whitepapers/NTangible-The-Draft-Signal-August-2026.pdf',
    },
    {
        big: 'About 1/6', label: 'Grit Isn\'t Clutch · October 2026',
        body: '164 baseball players took the Grit Scale and the Clutch Factor™ in the same sitting. The two are related, and not by much: grit explains about a sixth of the differences in scores. Of the 26 grittiest athletes, 15 scored under 750.',
        n: 'n = 164', href: 'https://ntangible.co/whitepapers/NTangible-Grit-Isnt-Clutch-October-2026.pdf',
    },
    {
        big: 'Top 5%', label: 'Where 800+ sits in baseball',
        body: '800+ is the top 5% of every baseball player we have assessed: 4.8% of 1,299 baseball athletes. Baseball only.',
        n: 'n = 1,299', href: 'https://ntangible.co/research',
    },
];

const PIPELINE: { sport: string; stage: string; body: string }[] = [
    { sport: 'Eight sports at once', stage: 'Launching soon', body: 'The NIL white paper below covers baseball, softball, women\'s volleyball, football, men\'s and women\'s soccer, and men\'s and women\'s basketball.' },
    { sport: 'Softball', stage: 'Sample growing', body: 'Softball athletes are assessed today. A softball paper follows as the sample grows.' },
    { sport: 'Golf', stage: 'Trial, Jan to Mar 2027', body: 'A small pressure trial with golfers, with a readout in spring 2027.' },
    { sport: 'Football', stage: 'Pilot, early 2027', body: 'A college football pilot is planned for early 2027.' },
    { sport: 'IMG Academy', stage: 'With the integration', body: 'A multi-sport study at IMG Academy, designed and co-authored by IMG\'s staff. See below.' },
];

const LIBRARY: { title: string; date: string; href?: string }[] = [
    { title: 'Grit Isn\'t Clutch', date: 'October 2026', href: 'https://ntangible.co/whitepapers/NTangible-Grit-Isnt-Clutch-October-2026.pdf' },
    { title: 'The D1 Signal', date: 'October 2026', href: 'https://ntangible.co/blog/the-d1-signal-showcase-whitepaper/' },
    { title: 'The Pressure Test', date: 'September 2026', href: 'https://ntangible.co/blog/mental-performance-gap-college-athletics/' },
    { title: 'The Draft Signal', date: 'August 2026', href: 'https://ntangible.co/whitepapers/NTangible-The-Draft-Signal-August-2026.pdf' },
    { title: 'From Clutch Outcomes to Pressure Behavior', date: 'April 2026', href: 'https://drive.google.com/file/d/1Co3EUQOxadIwDkTSastxkQ4IJouXBAdB/view?usp=sharing' },
    { title: 'From Pressure Performance to Program Economics', date: 'April 2026', href: 'https://drive.google.com/file/d/1Qn8SMEzoStulq9UzsGF1aHGmjqRuiFBj/view' },
    { title: 'Dyadic Congruence', date: 'February 2026' },
    { title: 'Individualized Pressure Profiling', date: 'December 2025' },
    { title: 'Inter-Rater Reliability', date: 'September 2025' },
    { title: 'Predictive Findings of Clutch Performance in Collegiate Baseball', date: 'September 2025' },
];

export const RecruitingCorrelations: React.FC = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="research">
        <div className="mb-10 sm:mb-12 max-w-3xl">
            <p className="nt-kicker mb-3">The research behind the score</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                What we are seeing, with the sample behind every number.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                Ten white papers published so far. Each states its sample, its comparison and its limits. The score
                is built to measure how decision-making holds up as the leverage rises; staff use it alongside
                scouting, film and what they see in competition.
            </p>
        </div>

        {/* 1. COMMITMENT RATE */}
        <div className="rounded-card border border-line-strong bg-white overflow-hidden mb-6">
            <div className="px-5 sm:px-8 py-4 border-b border-line flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">1 &middot; Commitment rate &middot; The D1 Signal &middot; October 2026</p>
                <a href="https://ntangible.co/blog/the-d1-signal-showcase-whitepaper/" target="_blank" rel="noopener noreferrer" className="nt-btn-link shrink-0">Read the paper <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8">
                <div className="lg:col-span-6 space-y-6">
                    {[
                        { label: 'Scored 750+', pct: 49, of: '34 of 69 players' },
                        { label: 'Scored below 750', pct: 23, of: '55 of 240 players' },
                    ].map(b => (
                        <div key={b.label}>
                            <div className="flex items-baseline justify-between mb-2">
                                <p className="text-ink text-[15px] font-semibold">{b.label}</p>
                                <p className="font-mono text-[11px] text-gray-brand tabular-nums">{b.of}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex-1 h-4 rounded-full bg-chip border border-line overflow-hidden">
                                    <div className={`h-full rounded-full ${b.pct > 30 ? 'bg-ink' : 'bg-ink/40'}`} style={{ width: `${b.pct * 1.6}%` }} />
                                </div>
                                <p className="w-16 text-right text-3xl font-semibold text-ink tracking-tightest tabular-nums">{b.pct}%</p>
                            </div>
                        </div>
                    ))}
                    <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.14em]">Reached a D1 roster or commitment</p>
                </div>
                <div className="lg:col-span-6">
                    <p className="text-base text-body leading-relaxed mb-4">
                        In <a href="https://ntangible.co/blog/the-d1-signal-showcase-whitepaper/" target="_blank" rel="noreferrer" style={LINK}>The D1 Signal</a>, a study of 309 high school baseball showcase players, 49% of those scoring 750+ reached a D1 roster or commitment, compared with 23% of those below 750. The study is observational, and outcomes ran in both directions: it does not predict any one player's future.
                    </p>
                    <p className="text-sm text-gray-brand leading-relaxed">
                        Why it matters for NCSA: this is the outcome NCSA families are paying for. The paper covers one sport and one
                        population, and the integration is how the same question gets answered for every sport on the platform.
                    </p>
                </div>
            </div>
        </div>

        {/* 2. WHAT IT TRACKS IN BASEBALL */}
        <div className="rounded-card border border-line-strong bg-white overflow-hidden mb-6">
            <div className="px-5 sm:px-8 py-4 border-b border-line">
                <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">2 &middot; Sport-specific findings &middot; Baseball, our largest sample</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line">
                {BASEBALL_FINDINGS.map(f => (
                    <a key={f.label} href={f.href} target="_blank" rel="noopener noreferrer" className="group p-5 sm:p-6 flex flex-col hover:bg-chip/40 transition-colors">
                        <p className="text-3xl font-semibold text-ink tracking-tightest tabular-nums mb-2">{f.big}</p>
                        <p className="text-ink text-sm font-semibold mb-2">{f.label}</p>
                        <p className="text-gray-brand text-[13px] leading-relaxed mb-4">{f.body}</p>
                        <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.14em] mt-auto tabular-nums">{f.n}</p>
                    </a>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border-t border-line">
                <img src="/landing/charts/draft-signal.svg" alt="The Draft Signal: headline findings" loading="lazy" className="w-full h-auto bg-white" />
                <img src="/landing/charts/grit-isnt-clutch.svg" alt="Grit Isn't Clutch: headline findings" loading="lazy" className="w-full h-auto bg-white" />
            </div>
            <p className="px-5 sm:px-8 py-4 border-t border-line text-[12px] text-gray-brand leading-relaxed">
                A plate-appearance study of collegiate hitters (April 2026) points the same way. Its findings are directional
                and exploratory, and the paper calls for confirmatory replication.
            </p>
        </div>

        {/* 3. BEYOND BASEBALL */}
        <div className="rounded-card border border-line-strong bg-white overflow-hidden mb-6">
            <div className="px-5 sm:px-8 py-4 border-b border-line">
                <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">3 &middot; Beyond baseball &middot; Assessed in 11 sports, published sport by sport as samples grow</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-line">
                {PIPELINE.map(p => (
                    <div key={p.sport} className="p-5 sm:p-6">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-pill border border-line-strong bg-chip font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-brand mb-3">{p.stage}</span>
                        <p className="text-ink text-sm font-semibold mb-1.5">{p.sport}</p>
                        <p className="text-gray-brand text-[13px] leading-relaxed">{p.body}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* 4. NIL + 5. PEER REVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-card border border-ink bg-white p-6 sm:p-8 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-pill bg-ink text-white font-mono text-[9px] font-medium uppercase tracking-[0.14em]">Launching soon</span>
                    <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">4 &middot; NIL evaluation</p>
                </div>
                <p className="text-2xl font-semibold text-ink tracking-tightest leading-snug mb-3">Clutch and NIL potential</p>
                <p className="text-sm text-body leading-relaxed mb-4">
                    A joint white paper with Prodisphere: Clutch Factor™ scores set against Prodisphere's season ratings and
                    estimated NIL potential, for 467 D1 and D2 athletes from 17 programs across eight sports, all tested before
                    their season. The findings are published with the paper.
                </p>
                <p className="text-[13px] text-gray-brand leading-relaxed mt-auto pt-4 border-t border-line">
                    For NCSA, the first look at how a pressure score sits next to on-field ratings and NIL estimates across
                    multiple sports, inside the population NCSA serves.
                </p>
            </div>
            <div className="rounded-card border border-line-strong bg-white p-6 sm:p-8 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-pill border border-line-strong bg-chip font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-brand">In preparation</span>
                    <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">5 &middot; Peer review</p>
                </div>
                <p className="text-2xl font-semibold text-ink tracking-tightest leading-snug mb-3">A manuscript for a peer-reviewed journal</p>
                <p className="text-sm text-body leading-relaxed mb-4">
                    The manuscript covers how the assessment is built and how consistently it measures, and how scores relate
                    to coach ratings and on-field outcomes in baseball and softball. It is written by an outside organizational
                    psychologist and is being prepared for submission to a peer-reviewed journal.
                </p>
                <p className="text-[13px] text-gray-brand leading-relaxed mt-auto pt-4 border-t border-line">
                    <span className="text-ink font-semibold">Early manuscript access.</span> IMG's mental performance staff can
                    read it before submission, under NDA, and tell us what they would want tested next.
                </p>
            </div>
        </div>

        {/* 6. IMG STUDY + LIBRARY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-card border border-line-strong bg-white p-6 sm:p-8">
                <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-3">6 &middot; With the integration &middot; led by IMG</p>
                <p className="text-xl font-semibold text-ink tracking-tightest leading-snug mb-3">A study at IMG Academy, designed by IMG's staff</p>
                <p className="text-sm text-body leading-relaxed mb-4">
                    IMG athletes take the assessment alongside the tools IMG already uses. IMG's mental performance staff set
                    the questions, own the study design and co-author what gets published. The question worth answering:
                    what does a sport-specific pressure read add on top of what you measure today, across every sport on campus?
                </p>
                <p className="text-[13px] text-gray-brand leading-relaxed">
                    We are also in discussion with the University of Florida Sports Analytics Laboratory about a research hub,
                    with the lab's analysts writing papers on the data under their own names.
                </p>
            </div>
            <div className="lg:col-span-7 rounded-card border border-line-strong bg-white overflow-hidden">
                <div className="px-5 sm:px-6 py-4 border-b border-line flex items-center justify-between gap-3">
                    <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">The library &middot; 10 white papers</p>
                    <a href="https://ntangible.co/research" target="_blank" rel="noopener noreferrer" className="nt-btn-link">ntangible.co/research <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>
                </div>
                <ul className="divide-y divide-line">
                    {LIBRARY.map(l => (
                        <li key={l.title}>
                            <a href={l.href ?? 'https://ntangible.co/research'} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 px-5 sm:px-6 py-2.5 hover:bg-chip/40 transition-colors">
                                <span className="text-sm text-ink group-hover:opacity-70">{l.title}</span>
                                <span className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.14em] shrink-0">{l.date}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <p className="text-[12px] text-gray-brand leading-relaxed mt-4">
            Scoring model developed with NTangible's psychologists. The Coach-Player Alignment Index was built with
            Dr. Ed Levine, the godfather of U.S. I/O psychology.
        </p>
    </section>
);

// --- INSIDE IMG ACADEMY'S DASHBOARD (screen grabs from the Team Demo running as IMG Academy) ---
const DASHBOARD_SHOTS: { src: string; title: string; caption: string; hash: string }[] = [
    { src: '/shots/img-demo/team-read.webp', title: 'The Team Read', caption: 'A written read of the roster after each testing round: where the team stands under pressure, by class and position, and what to do about it.', hash: '' },
    { src: '/shots/img-demo/matrix.webp', title: 'The alignment matrix', caption: 'Clutch Factor™ against coach alignment: who to trust in big moments, who needs more support, and how to coach each group.', hash: '#/team/football/matrix' },
    { src: '/shots/img-demo/team-football.webp', title: 'Every IMG roster', caption: 'Each team, each athlete, each testing round in one place, for coaches and the mental performance staff alike.', hash: '#/team/football' },
    { src: '/shots/img-demo/recruit-board.webp', title: 'Prospective student-athletes', caption: 'Assess athletes before they arrive on campus and compare them with the current roster at their position.', hash: '#/recruiting/football' },
];

export const DashboardShots = () => {
    const [active, setActive] = useState(0);
    const shot = DASHBOARD_SHOTS[active];
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="dashboard">
            <div className="mb-8 sm:mb-10 max-w-2xl">
                <p className="nt-kicker mb-3">Inside IMG Academy's dashboard</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                    Your teams, your staff, one view.
                </h2>
                <p className="text-lg text-body leading-relaxed">
                    This is the dashboard IMG's coaches and mental performance staff would use on campus, set up as
                    IMG Academy with sample rosters. Click any screen to open it live.
                </p>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
                {DASHBOARD_SHOTS.map((s, i) => (
                    <button
                        key={s.title}
                        onClick={() => setActive(i)}
                        className={`px-3.5 py-1.5 rounded-pill border font-mono text-[11px] font-medium tracking-[0.08em] uppercase transition-colors duration-150 ease-nt ${
                            i === active ? 'bg-ink text-white border-ink' : 'bg-white text-body border-line-strong hover:border-ink hover:text-ink'
                        }`}
                    >
                        {s.title}
                    </button>
                ))}
            </div>
            <a
                href={dashboardUrl(shot.hash)}
                className="group block rounded-card border border-line-strong bg-white overflow-hidden shadow-lift"
            >
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-chip/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                    <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                    <span className="ml-3 font-mono text-[10px] text-gray-brand tracking-[0.08em]">img.ntangible.co/dashboard</span>
                </div>
                <img src={shot.src} alt={`${shot.title}, IMG Academy dashboard`} loading="lazy" className="w-full h-auto block group-hover:opacity-95 transition-opacity" />
            </a>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mt-4">
                <p className="text-sm text-body leading-relaxed max-w-2xl"><span className="font-semibold text-ink">{shot.title}.</span> {shot.caption}</p>
                <a href={dashboardUrl(shot.hash)} className="nt-btn-link shrink-0 self-start">
                    Open it live <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" />
                </a>
            </div>
            <p className="text-[12px] text-gray-brand leading-relaxed mt-3">Sample data: athletes and staff are fictional.</p>
        </section>
    );
};

// --- ABOUT NTANGIBLE (shared by both proposals) ---
const PLATFORM_MEDIA = [
    { video: 'voice-assessment', kicker: 'What the athlete does', caption: 'About 15 minutes on any phone, answered out loud or typed. Clutch Factor™ and NTerpret™ come back together.' },
    { video: 'ncontrol-tour', kicker: 'What the coach sees', caption: 'NControl: the roster, recruiting, side-by-side comparison, alignment and Howie, in one place.' },
];
const TEAM = [
    { name: 'Dan Connerty', role: 'Founder and CEO', photo: '/landing/team/dan.webp', text: 'A former professional baseball player. Founded and ran Baseball Development Group, Canada\'s first data-driven baseball training center, before building NTangible.' },
    { name: 'Dr. Ed Levine', role: 'Chief Science Advisor', photo: '/landing/team/ed-levine.webp', text: 'The godfather of U.S. I/O psychology. Professor Emeritus at the University of South Florida, who helped develop the assessment.' },
    { name: 'Dr. Jon Levine', role: 'Director of Science', photo: '/landing/team/jon-levine.webp', text: 'A PhD-trained industrial-organizational psychologist with over 25 years building assessment programs.' },
    { name: 'Howie Schwartz', role: 'Executive Advisor, Sports Psychology', photo: '/landing/team/howie-schwartz.webp', text: 'A clinical psychologist with four decades in sport. Worked with Montreal Expos players, then consulted with athletes and teams across Major League Baseball.' },
];
const PRESS = [
    { logo: '/SBJ.png', outlet: 'Sports Business Journal', type: 'Feature · June 24, 2026', title: 'NTangible\'s pursuit to make clutch a measurable attribute.', href: 'https://www.sportsbusinessjournal.com/Articles/2026/06/24/ntangibles-pursuit-to-make-clutch-a-measurable-attribute/?issueId=AKO7YHR2AFDJJJ5NXWKUVL5NJE' },
    { logo: '/ysbr.png', dark: true, outlet: 'Youth Sports Business Report', type: 'Award · 2026', title: 'Dan Connerty named a 2026 Rising Star.', href: 'https://youthsportsbusinessreport.com/dan-connerty-wins-youth-sports-award-for-rising-star/' },
    { logo: '/landing/smt-winners.webp', outlet: 'SMT Data Challenge', type: 'Award · 2026', title: 'NTangible\'s team won the 2026 SMT Data Challenge with Shift Happens.', href: 'https://ntangible.co/blog/smt-data-challenge-2026-shift-happens/' },
];
const FILMS = [
    { id: 'dyoVse-bKx4', title: 'NTangible in 90 seconds', label: 'Overview', poster: '/landing/films/ntangible-90.jpg' },
    { id: 'mhY7L_WyEEw', title: 'Measuring the invisible', label: 'TEDx talk · TEDxUW', poster: 'https://i.ytimg.com/vi/mhY7L_WyEEw/hqdefault.jpg' },
    { id: '45MNCzxmOz4', title: 'Six Months to Daytona', label: 'RFK Racing · Part of the RFK TeK Alliance', poster: '/landing/films/rfk-poster.webp' },
    { id: 'DIwamWeF0MA', title: 'A Different Voice', label: 'Hofstra Baseball', poster: '/landing/films/hofstra-poster.webp' },
];

export const AboutNTangible = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="about">
        <div className="mb-10 sm:mb-12 max-w-2xl">
            <p className="nt-kicker mb-3">About NTangible</p>
            <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                The platform, the people and the proof.
            </h2>
            <p className="text-lg text-body leading-relaxed">
                Delivered through NControl, extended by Howie and the Coach-Player Alignment Index. The methodology
                draws on decades of research in industrial-organizational psychology, led by Chief Science Advisor Dr. Ed Levine.
            </p>
        </div>

        {/* Platform */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {PLATFORM_MEDIA.map(m => (
                <figure key={m.video} className="rounded-card border border-line-strong bg-white overflow-hidden">
                    <video src={`/media/${m.video}.mp4`} poster={`/media/${m.video}.jpg`} autoPlay muted loop playsInline preload="none" className="w-full h-auto block bg-chip" />
                    <figcaption className="p-5">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">{m.kicker}</p>
                        <p className="text-sm text-body leading-relaxed">{m.caption}</p>
                    </figcaption>
                </figure>
            ))}
        </div>

        {/* Team */}
        <p className="nt-kicker mb-5">The team</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-14">
            {TEAM.map(t => (
                <div key={t.name} className="bg-white p-6">
                    <img src={t.photo} alt={t.name} loading="lazy" className="w-16 h-16 rounded-full object-cover mb-4 grayscale" />
                    <p className="text-ink text-base font-semibold">{t.name}</p>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand mb-3">{t.role}</p>
                    <p className="text-gray-brand text-sm leading-relaxed">{t.text}</p>
                </div>
            ))}
        </div>

        {/* Press and awards */}
        <p className="nt-kicker mb-5">Press and awards</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mb-14">
            {PRESS.map(pr => (
                <a key={pr.outlet} href={pr.href} target="_blank" rel="noopener noreferrer" className="group bg-white p-6 flex flex-col hover:bg-chip/40 transition-colors">
                    <span className={`self-start mb-4 inline-flex items-center ${'dark' in pr && pr.dark ? 'bg-ink rounded-md px-2 py-1' : ''}`}>
                        <img src={pr.logo} alt={pr.outlet} loading="lazy" className="h-8 w-auto object-contain" />
                    </span>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-2">{pr.outlet} &middot; {pr.type}</p>
                    <p className="text-ink text-base font-semibold leading-snug mb-4">{pr.title}</p>
                    <span className="nt-btn-link mt-auto self-start">Read <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></span>
                </a>
            ))}
        </div>

        {/* Films */}
        <p className="nt-kicker mb-5">Films</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FILMS.map(f => (
                <a key={f.id} href={`https://www.youtube.com/watch?v=${f.id}`} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative rounded-card overflow-hidden border border-line-strong bg-chip aspect-video mb-3">
                        <img src={f.poster} alt={f.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                        <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-11 h-11 rounded-full bg-white/90 border border-line-strong flex items-center justify-center text-ink text-sm">&#9654;</span>
                        </span>
                    </div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-gray-brand mb-1">{f.label}</p>
                    <p className="text-ink text-sm font-semibold">{f.title}</p>
                </a>
            ))}
        </div>
    </section>
);

// --- WHAT EXISTS TODAY vs WHAT THE INTEGRATION BUILDS ---
const TodayVsBuild = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
            <div className="bg-white p-6 sm:p-8">
                <p className="nt-kicker mb-4">Live today</p>
                <ul className="space-y-2.5">
                    {[
                        'Clutch Factor™ and NTerpret™, live in 11 sports, about 15 minutes on any phone',
                        '7,000+ assessments and 1.2M data points, with 40+ collegiate programs',
                        'Athlete reports and the coach dashboard (open IMG Academy\'s version above)',
                        '10 published white papers, and a manuscript in preparation for peer review',
                    ].map(t => (
                        <li key={t} className="flex gap-2.5 text-[15px] text-body leading-relaxed"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" />{t}</li>
                    ))}
                </ul>
            </div>
            <div className="bg-white p-6 sm:p-8">
                <p className="nt-kicker mb-4">What the integration builds</p>
                <ul className="space-y-2.5">
                    {[
                        'The assessment inside the NCSA profile and the coach view',
                        'The $29 "Complete your profile" button on free NCSA profiles',
                        'The "your next step" section of the report, routing families to IMG Academy+ and IMG programs',
                        'Reports for IMG Academy campus programs and camp families',
                    ].map(t => (
                        <li key={t} className="flex gap-2.5 text-[15px] text-body leading-relaxed"><span className="w-[17px] shrink-0 mt-2.5 h-px bg-ink" />{t}</li>
                    ))}
                </ul>
                <p className="text-[12px] text-gray-brand leading-relaxed mt-5 pt-4 border-t border-line">We start with a pilot on a set of NCSA athletes, then go to full integration. First sport ships within 7 days of the LOI.</p>
            </div>
        </div>
    </section>
);

// --- REVENUE CHANNELS + MOCK PROJECTIONS ---
const CAMPERS = 5_000; // placeholder until IMG shares camp volume
type Scenario = { key: string; label: string; addon: number; aplus: number; camp: number };
const SCENARIOS: Scenario[] = [
    { key: 'x', label: 'Conservative', addon: 1, aplus: 1, camp: 2 },
    { key: 'y', label: 'Base',         addon: 2, aplus: 3, camp: 5 },
    { key: 'z', label: 'Upside',       addon: 4, aplus: 5, camp: 10 },
];
const scenarioModel = (sc: Scenario) => {
    const m = ncsaModel({ ...DEFAULT_INPUTS, addonUptakePct: sc.addon, aplusUptakePct: sc.aplus });
    const campFamilies = CAMPERS * (DEFAULT_INPUTS.belowGreatPct / 100) * (sc.camp / 100);
    const conv = (n: number) => n * (DEFAULT_INPUTS.belowGreatPct / 100) * (sc.aplus / 100);
    const paidFamilies = conv(DEFAULT_INPUTS.paid), addonFamilies = conv(m.addonBuyers);
    return { ...m, campFamilies, campRevenue: campFamilies * DEFAULT_INPUTS.packagePrice,
        paidFamilies, paidAplus: paidFamilies * DEFAULT_INPUTS.packagePrice,
        addonFamilies, addonAplus: addonFamilies * DEFAULT_INPUTS.packagePrice };
};

const RevenueLines: React.FC<{ onOpenTab: (id: TabId) => void }> = ({ onOpenTab }) => {
    const base = scenarioModel(SCENARIOS[1]);
    const rows = SCENARIOS.map(scenarioModel);
    const [sel, setSel] = useState(1);
    const [showTable, setShowTable] = useState(false);
    const sc = SCENARIOS[sel], x = rows[sel];
    const oneIn = (pct: number) => `about 1 in ${Math.round(100 / pct)}`;
    const perWeek = (n: number) => `about ${fmtCount(n / 52)} a week`;
    const bars = [
        { ch: 'NCSA', line: '$29 add-on, NCSA\'s share', v: x.addonKeep, max: rows[2].addonKeep,
          ctx: `${fmtCount(x.addonBuyers)} free-profile families buy the add-on, ${oneIn(sc.addon)}. NCSA keeps $${DEFAULT_INPUTS.addonRetail - DEFAULT_INPUTS.addonWholesale} of each.` },
        { ch: 'IMG Academy+', line: 'Personal Coach, from paid NCSA members', v: x.paidAplus, max: rows[2].paidAplus,
          ctx: `${fmtCount(x.paidFamilies)} families buy a $799 package, ${oneIn(sc.aplus)} of paid members below Great. That is ${perWeek(x.paidFamilies)}.` },
        { ch: 'IMG Academy+', line: 'Personal Coach, from $29 add-on buyers', v: x.addonAplus, max: rows[2].addonAplus,
          ctx: `${fmtCount(x.addonFamilies)} add-on families go on to buy a $799 package, ${oneIn(sc.aplus)} of those below Great.` },
        { ch: 'IMG Academy camps', line: 'Personal Coach, from camp reports', v: x.campRevenue, max: rows[2].campRevenue,
          ctx: `${fmtCount(x.campFamilies)} of ${fmtCount(CAMPERS)} camp families buy a $799 package, ${oneIn(sc.camp)} of campers below Great.` },
    ];
    const scaleMax = Math.max(...bars.map(b => b.max));
    const channels = [
        {
            n: 'Channel 1', name: 'NCSA', logo: '/NCSA.jpg',
            how: `One assessment a year in every paid package, for ${fmtCount(NCSA_PAID)} paid members. Our margin comes out of the package at $${base.tier.price.toFixed(2)} wholesale; pricing stays NCSA's call. On the 4.1M free profiles, a $29 "Complete your profile" add-on: NTangible nets the wholesale rate, NCSA keeps the rest.`,
            earns: 'Add-on revenue, and free profiles one step closer to paid',
        },
        {
            n: 'Channel 2', name: 'IMG Academy+', logo: '/IMGacademy+.png',
            how: 'About three in four athletes score below Great. Their report ends with a next step: IMG Academy+ Personal Coach (from $799 for 6 sessions), Essentials ($120 a year), or another IMG program. IMG\'s staff choose what is offered.',
            earns: 'Personal Coach and Essentials sales, at no outreach cost',
            tab: 'academy-plus' as TabId,
        },
        {
            n: 'Channel 3', name: 'IMG Academy campus', logo: '/IMG.png',
            how: 'Every campus program tested, the dashboard for coaches and the mental performance staff, and a study co-authored by IMG\'s staff. Included at no cost while the NCSA integration runs.',
            earns: 'In kind: no cost to the campus, not a revenue line',
            href: '/academy',
        },
        {
            n: 'Channel 4', name: 'IMG Academy camps', logo: '/IMG.png',
            how: 'Every camper gets a report their parents can read, with the same next step to Personal Coach, Essentials or a Total Athlete camp week. The report goes home with the family after camp ends.',
            earns: 'Personal Coach sales from camp families, and camp upgrades',
        },
    ];
    return (
        <>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="revenue">
            <div className="mb-10 sm:mb-12 max-w-3xl">
                <p className="nt-kicker mb-3">03 &middot; Revenue channels</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                    One product. Four channels.
                </h2>
                <p className="text-lg text-body leading-relaxed">
                    NCSA, IMG Academy+, IMG Academy's campus and IMG Academy camps each use the assessment differently
                    and each earns differently. Each line stands on its own.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                {channels.map(c => (
                    <div key={c.name} className="bg-white p-6 flex flex-col">
                        <img src={c.logo} alt="" className="h-7 w-auto object-contain self-start mb-5" />
                        <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-1">{c.n}</p>
                        <p className="text-ink text-lg font-semibold mb-3">{c.name}</p>
                        <p className="text-gray-brand text-sm leading-relaxed mb-4">{c.how}</p>
                        <p className="text-[13px] text-ink font-semibold leading-snug pt-3 border-t border-line mt-auto">{c.earns}</p>
                        {c.tab && <button onClick={() => onOpenTab(c.tab!)} className="nt-btn-link mt-4 self-start">See the report <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></button>}
                        {c.href && <a href={c.href} className="nt-btn-link mt-4 self-start">The campus proposal <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></a>}
                    </div>
                ))}
            </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24 scroll-mt-20" id="projections">
            <div className="mb-10 sm:mb-12 max-w-3xl">
                <p className="nt-kicker mb-3">04 &middot; Mock projections</p>
                <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                    What each channel could earn in a year.
                </h2>
                <p className="text-lg text-body leading-relaxed">
                    Illustrative, not a forecast: three take-up scenarios on NCSA's numbers today
                    ({fmtCount(NCSA_PAID)} paid members, {(NCSA_PROFILES / 1_000_000).toFixed(1)}M profiles, per NCSA) and IMG's
                    published prices. The pilot replaces these assumptions with real take-up.
                </p>
            </div>

            {/* At a glance */}
            <div className="bg-white border border-line-strong rounded-card p-5 sm:p-8 mb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
                    <div className="inline-flex p-1 rounded-pill border border-line-strong bg-chip self-start">
                        {SCENARIOS.map((o, i) => (
                            <button key={o.key} onClick={() => setSel(i)}
                                className={`px-4 py-1.5 rounded-pill text-[13px] font-semibold transition-colors duration-150 ease-nt ${sel === i ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}>
                                {o.label}
                            </button>
                        ))}
                    </div>
                    <p className="text-[12px] text-gray-brand">Per year. Bars share one scale, so you can compare channels and scenarios.</p>
                </div>
                <div className="space-y-6">
                    {bars.map(b => (
                        <div key={b.line} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 md:items-center">
                            <div className="md:col-span-4">
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">{b.ch}</p>
                                <p className="text-ink text-[15px] font-semibold leading-snug">{b.line}</p>
                            </div>
                            <div className="md:col-span-8">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1 h-3 rounded-full bg-chip border border-line overflow-hidden">
                                        <div className="h-full bg-ink rounded-full transition-[width] duration-500 ease-nt" style={{ width: `${Math.max(1, (b.v / scaleMax) * 100)}%` }} />
                                    </div>
                                    <p className="w-20 text-right text-xl sm:text-2xl font-semibold text-ink tracking-tightest tabular-nums">{fmtShort(b.v)}</p>
                                </div>
                                <p className="text-[13px] text-body leading-relaxed mt-1.5 tabular-nums">{b.ctx}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden mt-8">
                    <div className="bg-white p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">IMG Academy campus</p>
                        <p className="text-ink font-semibold">Included, $0 cost</p>
                        <p className="text-[13px] text-body mt-1">Testing, dashboard and a co-authored study, while NCSA is live.</p>
                    </div>
                    <div className="bg-white p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">NCSA's cost, our margin</p>
                        <p className="text-ink font-semibold tabular-nums">{fmtShort(x.bundledCost)} a year</p>
                        <p className="text-[13px] text-body mt-1 tabular-nums">${x.tier.price.toFixed(2)} per paid member, or ${(x.tier.price / 12).toFixed(2)} a month. The same in every scenario.</p>
                    </div>
                </div>
            </div>

            <button onClick={() => setShowTable(v => !v)} className="font-mono text-[11px] font-medium text-gray-brand hover:text-ink uppercase tracking-[0.16em] transition-colors flex items-center gap-2 mb-4">
                <span>{showTable ? '−' : '+'}</span> {showTable ? 'Hide' : 'Show'} all three scenarios side by side
            </button>
            {showTable && (
            <div className="bg-white border border-line-strong rounded-card overflow-x-auto">
                <table className="w-full min-w-[720px] text-sm tabular-nums">
                    <thead>
                        <tr className="border-b border-line-strong">
                            <th className="text-left p-4 sm:p-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Per year</th>
                            {SCENARIOS.map(sc => (
                                <th key={sc.key} className={`text-right p-4 sm:p-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${sc.key === 'y' ? 'text-ink' : 'text-gray-brand'}`}>{sc.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {[
                            { ch: 'NCSA', line: '$29 add-on, NCSA\'s share', v: rows.map(x => fmtShort(x.addonKeep)), sub: SCENARIOS.map(sc => `${sc.addon}% of free profiles`) },
                            { ch: 'IMG Academy+', line: 'Personal Coach, from paid NCSA members', v: rows.map(x => fmtShort(x.paidAplus)), sub: SCENARIOS.map((sc, i) => `${sc.aplus}% of below Great · ${fmtCount(rows[i].paidFamilies)} families`) },
                            { ch: 'IMG Academy+', line: 'Personal Coach, from $29 add-on buyers', v: rows.map(x => fmtShort(x.addonAplus)), sub: SCENARIOS.map((sc, i) => `${sc.aplus}% of below Great · ${fmtCount(rows[i].addonFamilies)} families`) },
                            { ch: 'IMG Academy camps', line: 'Personal Coach, from camp reports', v: rows.map(x => fmtShort(x.campRevenue)), sub: SCENARIOS.map((sc, i) => `${sc.camp}% of below Great · ${fmtCount(rows[i].campFamilies)} families`) },
                            { ch: 'IMG Academy campus', line: 'Testing, dashboard and study', v: rows.map(() => 'Included'), sub: rows.map(() => '$0 cost while NCSA is live') },
                        ].map(row => (
                            <tr key={row.line}>
                                <td className="p-4 sm:p-5 align-top">
                                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">{row.ch}</p>
                                    <p className="text-ink font-semibold">{row.line}</p>
                                </td>
                                {row.v.map((v, i) => (
                                    <td key={i} className={`p-4 sm:p-5 text-right align-top ${i === 1 ? 'bg-chip/50' : ''}`}>
                                        <p className="text-xl sm:text-2xl font-semibold text-ink tracking-tightest">{v}</p>
                                        <p className="text-[11px] text-gray-brand mt-1">{row.sub[i]}</p>
                                    </td>
                                ))}
                            </tr>
                        ))}
                        <tr className="border-t border-line-strong">
                            <td className="p-4 sm:p-5 align-top">
                                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">NCSA's cost</p>
                                <p className="text-ink font-semibold">Our margin, from paid packages</p>
                            </td>
                            {rows.map((x, i) => (
                                <td key={i} className={`p-4 sm:p-5 text-right align-top ${i === 1 ? 'bg-chip/50' : ''}`}>
                                    <p className="text-xl sm:text-2xl font-semibold text-ink tracking-tightest">{fmtShort(x.bundledCost)}</p>
                                    <p className="text-[11px] text-gray-brand mt-1">${x.tier.price.toFixed(2)} per paid member, or ${(x.tier.price / 12).toFixed(2)} a month</p>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
            )}
            <p className="text-[12px] text-gray-brand leading-relaxed mt-4 max-w-4xl">
                Assumptions: {DEFAULT_INPUTS.belowGreatPct}% of athletes score below Great (75 to 80% in our data). Personal Coach
                is modeled at IMG's entry package only, $799 for 6 sessions; larger packages, Essentials, camp upgrades and an
                optional six-month retest are not counted. Camps assume {fmtCount(CAMPERS)} campers a year, a placeholder until
                IMG shares camp volume. NCSA's add-on share is ${DEFAULT_INPUTS.addonRetail - DEFAULT_INPUTS.addonWholesale} of each $29.
                {' '}<button onClick={() => onOpenTab('economics')} className="nt-btn-link !inline-flex">Change the inputs <ArrowRight size={12} strokeWidth={1.8} className="nt-arrow" /></button>
            </p>
        </section>
        </>
    );
};

// --- LEAD-GEN REPORT: where you are, where you need to be, the IMG services that get you there ---
const LeadGenReport = () => {
    const lo = 500, hi = 850, score = 684, target = 750;
    const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
    const services = [
        { name: 'IMG Academy+ Personal Coach: Mental Performance', note: 'Live 1-on-1 with an IMG mental performance coach, 40-minute sessions, starting from this report', price: 'from $799 for 6 sessions', cta: 'Book a coach', primary: true },
        { name: 'IMG Academy+ Essentials', note: 'On-demand workshops like Conquering Pre-Competition Anxiety and Mastering Focus for Performance', price: '$120 / year', cta: 'Start Essentials', primary: false },
        { name: 'IMG Academy Total Athlete camp', note: 'A week on campus with a daily mental performance specialization', price: 'Dates & pricing from IMG', cta: 'See camps', primary: false },
    ];
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5">
                    <p className="nt-kicker mb-3">Lead generation, built into the report</p>
                    <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                        Where you are. Where you need to be. Who at IMG gets you there.
                    </h3>
                    <p className="text-lg text-body leading-relaxed mb-6">
                        Every report closes on three things: the athlete's score today, the next range up, and the IMG
                        services that help them get there, each one click away. The family sees a development plan, and
                        IMG's mental performance staff choose which services appear and how they are worded.
                    </p>
                    <ul className="space-y-3">
                        {[
                            ['Where you are', 'The score and range, in plain language, with what is going well.'],
                            ['Where you need to be', 'The next range up and the two or three things to work on first.'],
                            ['How to get there', 'IMG Academy+ Personal Coach (from $799 for 6 sessions), Essentials ($120 a year), a Total Athlete camp, or any other IMG service IMG wants in front of the family.'],
                        ].map(([k, v]) => (
                            <li key={k} className="flex gap-3 text-[15px] text-body leading-relaxed">
                                <Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-1" />
                                <span><span className="text-ink font-semibold">{k}.</span> {v}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Report mock */}
                <div className="lg:col-span-7">
                    <div className="rounded-card border border-line-strong bg-white overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-line bg-chip/60">
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gray-brand">Clutch Factor™ report &middot; your next step</p>
                            <img src="/IMGacademy+.png" alt="IMG Academy+" className="h-5 w-auto object-contain" />
                        </div>
                        <div className="p-5 sm:p-7">
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-1">Where you are</p>
                                    <p className="text-4xl font-semibold text-ink tracking-tightest tabular-nums">{score}</p>
                                    <p className="text-sm text-body">Average</p>
                                </div>
                                <div>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-1">Where you need to be</p>
                                    <p className="text-4xl font-semibold text-ink tracking-tightest tabular-nums">{target}+</p>
                                    <p className="text-sm text-body">Great</p>
                                </div>
                            </div>
                            {/* Scale */}
                            <div className="relative h-2.5 rounded-full bg-chip border border-line mb-2">
                                <div className="absolute inset-y-0 rounded-r-full bg-ink/15" style={{ left: `${pct(target)}%`, right: 0 }} />
                                <div className="absolute inset-y-0 left-0 rounded-l-full bg-ink/70" style={{ width: `${pct(score)}%` }} />
                                <div className="absolute -top-1.5 w-1 h-5 rounded-full bg-ink" style={{ left: `calc(${pct(score)}% - 2px)` }} />
                            </div>
                            <div className="relative h-4 mb-6 font-mono text-[10px] text-gray-brand tabular-nums">
                                <span className="absolute left-0">{lo}</span>
                                <span className="absolute -translate-x-1/2" style={{ left: `${pct(651)}%` }}>651</span>
                                <span className="absolute -translate-x-1/2 text-ink" style={{ left: `${pct(target)}%` }}>{target} Great</span>
                                <span className="absolute right-0">{hi}</span>
                            </div>
                            <div className="rounded-card border border-line bg-chip/40 p-4 mb-6">
                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-2">What to work on first</p>
                                <p className="text-sm text-body leading-relaxed">Resetting after a mistake, and decision speed late in close games. {target - score} points to the Great range.</p>
                            </div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-brand mb-3">IMG services to help you get there</p>
                            <div className="divide-y divide-line border border-line rounded-card">
                                {services.map(sv => (
                                    <div key={sv.name} className="flex items-center gap-4 p-4">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-ink">{sv.name}</p>
                                            <p className="text-[12px] text-gray-brand leading-snug">{sv.note} &middot; <span className="tabular-nums">{sv.price}</span></p>
                                        </div>
                                        <span className={`shrink-0 px-3 py-1.5 rounded-pill text-[11px] font-semibold ${sv.primary ? 'bg-ink text-white' : 'border border-line-strong text-ink'}`}>{sv.cta}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="text-[12px] text-gray-brand leading-relaxed mt-3">Illustrative report. The athlete is fictional; IMG's staff set the services shown and the wording.</p>
                </div>
            </div>
        </section>
    );
};

// --- WHY NCSA, WHY NOW ---
const WhyNow = () => (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
        <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
            <p className="nt-kicker mb-3">Why NCSA, why now</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-5 max-w-3xl">
                Be the recruiting platform that moved first on the mental side.
            </h2>
            <p className="text-base sm:text-lg text-body leading-relaxed mb-8 max-w-3xl">
                Every recruiting platform shows stats and film. None of them yet shows how an athlete performs under
                pressure. That is where recruiting analytics is heading, and the platform that moves first sets the
                standard families and coaches expect everywhere else.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                {[
                    { k: 'Faster than a build', t: 'Live in weeks, not years', b: 'Eleven sports, scoring, reports and the coach dashboard already run in production. An internal build spends its first year and a half collecting data we already have.' },
                    { k: 'Low cost to add', t: 'Carried by NCSA\'s own add-on', b: 'The wholesale rate comes out of package revenue. The $29 add-on is new revenue on profiles that pay nothing today, and NCSA\'s share of it can cover the included assessment on its own.' },
                    { k: 'Ahead for years', t: 'A lead competitors have to chase', b: 'Every year of testing on NCSA profiles is data no other platform has. Mental performance becomes part of what an NCSA profile means.' },
                ].map(c => (
                    <div key={c.k} className="bg-white p-6 sm:p-7">
                        <p className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-3">{c.k}</p>
                        <p className="text-ink text-base font-semibold mb-2">{c.t}</p>
                        <p className="text-gray-brand text-sm leading-relaxed">{c.b}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- INSET TAB NAVIGATION ---
type TabId = 'coaches' | 'elevate' | 'academy-plus' | 'economics' | 'activation';

const TABS: { id: TabId; label: string }[] = [
    { id: 'coaches', label: "For College Coaches" },
    { id: 'elevate', label: 'The Elevate Play' },
    { id: 'academy-plus', label: 'The Academy+ Engine' },
    { id: 'economics', label: 'The Economics' },
    { id: 'activation', label: 'Activation & Rollout' },
];

// --- MAIN LANDING PAGE ---
const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const tabSectionRef = useRef<HTMLDivElement>(null);

  const [showTestDrive, setShowTestDrive] = useState(false);
  const [showClutchReport, setShowClutchReport] = useState(false);
  const [showNterpretReport, setShowNterpretReport] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('coaches');

  useEffect(() => {
    setIsLoaded(true);
    // Warm dashboard chunks in the background so view-to-view navigation
    // later is instant rather than chunk-loaded.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(() => preloadDashboard());
    else setTimeout(preloadDashboard, 300);
  }, []);

  const handleEnter = (view?: ViewType) => {
    onEnter('IMG ACADEMY', view);
  };

  const handleTabChange = (id: TabId) => {
    setActiveTab(id);
    requestAnimationFrame(() => {
      tabSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const renderTabPanel = () => {
    switch (activeTab) {
      case 'coaches':
        return (
          <>
              {/* HERO - THESIS */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
                  <div className="max-w-3xl">
                      <h2 className="text-4xl sm:text-6xl font-semibold text-ink tracking-tightest leading-[1.02] mb-6">
                          Coaches log in.
                      </h2>
                      <p className="text-lg sm:text-xl text-body leading-relaxed">
                          NTangible isn't just an assessment. College coaches integrate directly into the platform
                          and run the Coach&ndash;Player Alignment Index against any NCSA or SportsRecruits profile -
                          a free, always-on dashboard that answers <span className="text-ink font-medium">will this athlete mesh with my system</span>{' '}
                          before the first call.
                      </p>
                  </div>
              </section>

              {/* INSIDE THE NCSA PROFILE - native integration mockup */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <div className="flex items-center gap-3 mb-3">
                          <img src="/NCSA.jpg" alt="NCSA" className="h-6 w-auto object-contain rounded" />
                          <p className="nt-kicker">Inside the NCSA profile</p>
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          This is your NCSA profile with NTangible inside.
                      </h3>
                      <p className="text-lg text-body leading-relaxed">
                          Two surfaces NCSA already ships - the athlete card families share with coaches,
                          and the match analysis the coach sees on their end. Both extend with a Clutch Factor
                          score and a Coach&ndash;Player Alignment Index that live native to the existing chrome.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-start">
                      {/* Athlete card with Clutch Factor baked into the image */}
                      <div>
                          <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-4">
                              Athlete profile card
                          </p>
                          <img
                              src="/get-noticed-clutch.png"
                              alt="NCSA athlete profile card for Marcus Copeland with Clutch Factor"
                              className="w-full h-auto block rounded-card border border-line-strong"
                          />
                          <p className="text-sm text-body leading-relaxed mt-5">
                              <span className="text-ink font-semibold">What we add:</span> a Clutch Factor
                              score sitting alongside GPA and SAT - the recruiting signal college coaches
                              don't have today.
                          </p>
                      </div>

                      {/* Match analysis with Coach-Player Alignment Index baked in */}
                      <div>
                          <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-4">
                              Match analysis (coach view)
                          </p>
                          <img
                              src="/match-analysis-aligned.png"
                              alt="NCSA match analysis with Coach-Player Alignment Index integrated"
                              className="w-full h-auto block rounded-card border border-line-strong"
                          />
                          <p className="text-sm text-body leading-relaxed mt-5">
                              <span className="text-ink font-semibold">What we add:</span> a Coach&ndash;Player
                              Alignment Index that extends NCSA's Athletic and Academic comparisons with
                              system, room, and pressure-response alignment.
                          </p>
                      </div>
                  </div>
              </section>

              {/* THREE VIEWS - how a coach actually uses the dashboard */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">The coach workflow</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          From the public board to the private note.
                      </h3>
                      <p className="text-lg text-body leading-relaxed mb-4">
                          Three views, one workflow - the path every coach walks from first scroll to final decision.
                      </p>
                      <p className="text-sm text-gray-brand italic leading-relaxed border-l-2 border-line-strong pl-4">
                          Screens below are from NTangible's internal college coach dashboard. These three
                          views would be integrated directly into the NCSA interface, not run as a separate tool.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      {[
                          {
                              step: '01',
                              eyebrow: 'Discover',
                              title: 'Clutch Factor Leaderboard',
                              blurb: "The ranking every coach lands on first, of athletes who opt in. Filterable by sport, position, state, grad year, GPA, and height/weight - thousands narrowed to a short list in seconds.",
                              src: '/collegeleaderboard.png',
                              alt: 'Clutch Factor Leaderboard - ranking of athletes who opt in',
                          },
                          {
                              step: '02',
                              eyebrow: 'Shortlist',
                              title: 'My Top Targets',
                              blurb: "The Trust / Anchors view (Clutch 750+, alignment 62.5%+) - the coach's personal board, ranked by alignment with their program.",
                              src: '/collegetoptargets.png',
                              alt: "My Top Targets - athletes ranked by Alignment for the coach's program",
                          },
                          {
                              step: '03',
                              eyebrow: 'Decide',
                              title: 'My Watchlist',
                              blurb: "Clutch Factor™, NTerpret™, highlight tape, and the staff's in-person observations on the same card. Shareable with assistants in one link.",
                              src: '/collegenotes.png',
                              alt: 'My Watchlist - private scouting log tied to each athlete profile',
                          },
                      ].map((view) => (
                          <div key={view.step} className="rounded-card border border-line-strong bg-white overflow-hidden flex flex-col">
                              <div className="bg-chip border-b border-line">
                                  <img
                                      src={view.src}
                                      alt={view.alt}
                                      loading="lazy"
                                      className="w-full h-auto block"
                                  />
                              </div>
                              <div className="p-5 sm:p-6 flex flex-col">
                                  <div className="flex items-center gap-2.5 mb-3">
                                      <span className="font-mono text-[10px] font-medium tabular-nums text-gray-brand tracking-[0.16em]">{view.step}</span>
                                      <span className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em]">{view.eyebrow}</span>
                                  </div>
                                  <h4 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest leading-snug mb-2">{view.title}</h4>
                                  <p className="text-sm text-body leading-relaxed">{view.blurb}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </section>

              {/* WHY IMG WANTS THIS - single-panel value + dashboard disclaimer */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <div className="max-w-3xl">
                          <div className="w-11 h-11 rounded-card bg-chip border border-line-strong flex items-center justify-center mb-5">
                              <Activity size={20} strokeWidth={1.8} className="text-ink" />
                          </div>
                          <p className="nt-kicker mb-3">Why IMG wants this on every profile</p>
                          <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tightest mb-5">
                              Stickier coaches, stickier families.
                          </h3>
                          <ul className="space-y-3 mb-7">
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> A signal college coaches can't get anywhere else - pulls them into NCSA/SR instead of competing platforms</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Higher coach engagement per profile = higher commit conversion = the metric NCSA already sells on</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Every alignment view is a touchpoint NCSA can surface to the family</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Differentiates NCSA + SR against 247, On3, Rivals - they have stats; you'd have alignment</li>
                          </ul>
                          <p className="text-sm text-gray-brand italic leading-relaxed border-l-2 border-line-strong pl-4">
                              Heads-up on the visuals: the dashboards and athlete cards shown on this tab are
                              NTangible's current production product. At integration, the Alignment Index,
                              Clutch Factor™, and workflow surfaces would adopt IMG's design system and ship
                              native to NCSA + SportsRecruits, not as a separate tool.
                          </p>
                      </div>
                  </div>
              </section>

              {/* CPA INDEX - signature feature spotlight */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <div className="max-w-3xl mb-10 sm:mb-12">
                          <div className="inline-flex items-center gap-2 bg-chip border border-line-strong px-3 py-1 rounded-pill mb-5">
                              <Target size={13} strokeWidth={1.8} className="text-ink" />
                              <span className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em]">Powered by NTangible IP</span>
                          </div>
                          <h3 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-5">
                              The Alignment Index.
                          </h3>
                          <p className="text-lg sm:text-xl text-body leading-relaxed">
                              One 0-100 score that shows how closely an athlete sees the game the way your
                              staff does, before the first call.
                          </p>
                      </div>

                      {/* MOCKUP */}
                      <div className="rounded-card overflow-hidden border border-line-strong bg-white mb-10 sm:mb-12">
                          <img
                              src="/coachalignmentmockup.png"
                              alt="Alignment Index - athlete card showing a 93% Exceptional alignment score"
                              className="w-full h-auto block"
                          />
                      </div>

                      {/* RUBRIC - 5 tiers, compact horizontal */}
                      <div className="mb-10 sm:mb-12">
                          <p className="nt-kicker mb-4">
                              The rubric
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                              {[
                                  { range: '75 - 100',    tier: 'Exceptional',   bar: 'bg-ink',          line: 'Processes the game exactly like the coach.' },
                                  { range: '62.5 - 74.9', tier: 'Strong',        bar: 'bg-ink/70',       line: "Agrees with the goal, may take a different path." },
                                  { range: '50 - 62.4',   tier: 'Conditional',   bar: 'bg-ink/50',       line: 'Transactional alignment. Cracks under losing.' },
                                  { range: '37.5 - 49.9', tier: 'Developmental', bar: 'bg-ink/30',       line: 'Processes decisions differently. Needs structure.' },
                                  { range: '0 - 37.4',    tier: 'Poor', bar: 'bg-line-strong',  line: 'High friction risk. Talk before committing.' },
                              ].map((row) => (
                                  <div key={row.tier} className="bg-white p-4 sm:p-5 flex flex-col">
                                      <span className={`block h-0.5 w-8 ${row.bar} rounded-full mb-3`} />
                                      <p className="text-ink text-sm sm:text-base font-semibold tabular-nums mb-0.5">{row.range}%</p>
                                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-2">{row.tier}</p>
                                      <p className="text-xs sm:text-[13px] text-gray-brand leading-snug">{row.line}</p>
                                  </div>
                              ))}
                          </div>
                      </div>

                      {/* THE PUNCH LINE */}
                      <div className="rounded-card border border-ink bg-white p-7 sm:p-9">
                          <p className="text-xl sm:text-2xl text-ink leading-snug font-medium max-w-3xl">
                              Coaches keep coming back to IMG Academy because this signal lives nowhere else.
                              Athletes buy the profile to be seen by the programs they'll actually mesh with.
                              That's the moat.
                          </p>
                      </div>
                  </div>
              </section>
          </>
        );

      case 'elevate':
        return (
          <>
              {/* HERO - THE THESIS */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
                  <div className="max-w-3xl">
                      <div className="flex items-center gap-3 mb-6">
                          <img src="/IMGElevate.png" alt="Elevate by IMG Academy" className="h-9 w-auto object-contain" />
                      </div>
                      <h2 className="text-4xl sm:text-6xl font-semibold text-ink tracking-tightest leading-[1.02] mb-6">
                          Every athlete at every Elevate academy.
                      </h2>
                      <p className="text-lg sm:text-xl text-body leading-relaxed">
                          Elevate already sells IMG curriculum into outside academies. Bundle an NCSA profile
                          and a sport-specific assessment into that license, and every academy deal becomes
                          hundreds of recruiting-ready athletes on day one.
                      </p>
                  </div>
              </section>

              {/* VISUAL - Elevate Essentials with a Clutch Factor lesson on the laptop */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card overflow-hidden border border-line-strong bg-white">
                      <img
                          src="/elevate-main-essentials.png"
                          alt="Elevate by IMG Academy Essentials - a Clutch Factor lesson"
                          className="w-full h-auto block"
                          loading="lazy"
                      />
                  </div>
              </section>

              {/* THE TAM UNLOCK */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">Why this changes the ceiling</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          NCSA's TAM stops being self-signup.
                      </h3>
                      <p className="text-lg text-body leading-relaxed">
                          The 4.5M-athlete pool is the floor, not the ceiling. The ceiling is every program
                          Elevate already touches - sports academies, Nord Anglia campuses, federation
                          training centers. None of them currently flow through NCSA's funnel.
                      </p>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">80+</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Nord Anglia campuses</p>
                          <p className="text-gray-brand text-sm leading-relaxed">Across 30 countries, already in EQT's distribution graph. Each one a candidate Elevate license.</p>
                      </div>
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">100%</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Roster coverage per academy</p>
                          <p className="text-gray-brand text-sm leading-relaxed">Bundled, not opt-in. Every athlete on the roster gets the profile and the assessment as part of the school's license.</p>
                      </div>
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">0</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Net-new sales motion</p>
                          <p className="text-gray-brand text-sm leading-relaxed">Rides Elevate's existing B2B-to-schools pipeline. No separate NCSA outbound, no per-family conversion funnel.</p>
                      </div>
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">5</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Report languages</p>
                          <p className="text-gray-brand text-sm leading-relaxed">Athletes take it in their own language, with reports in English, Spanish, Korean, Traditional Chinese and Japanese.</p>
                      </div>
                  </div>
              </section>

              {/* THE MECHANICS - 3 steps */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">How the bundle works</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          One signature. Every athlete recruiting-ready.
                      </h3>
                      <p className="text-lg text-body leading-relaxed">
                          The academy doesn't run a separate procurement for NCSA. The bundle ships with the
                          Elevate license - same contract, same renewal cycle, same admin owner.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                      {[
                          {
                              step: '01',
                              title: 'Academy signs the Elevate license',
                              body: "NCSA + assessment is a line item on the contract Elevate already sells - not a separate sale.",
                          },
                          {
                              step: '02',
                              title: 'Roster ingest creates profiles automatically',
                              body: 'Athletic department uploads the roster. Every athlete gets an NCSA profile and a sport-specific assessment invite as part of the school program.',
                          },
                          {
                              step: '03',
                              title: 'Profiles become searchable to coaches',
                              body: "Clutch Factor™, Coach-Player Alignment Index, full NCSA chrome - on every athlete card. The academy gets a recruiting outcome it can market to the next parent.",
                          },
                      ].map((s) => (
                          <div key={s.step} className="bg-white p-6 sm:p-8 flex flex-col">
                              <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-3 tabular-nums">Step {s.step}</p>
                              <h4 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest mb-3 leading-snug">{s.title}</h4>
                              <p className="text-sm text-body leading-relaxed">{s.body}</p>
                          </div>
                      ))}
                  </div>
              </section>

              {/* CLOSER */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-9">
                          <div className="shrink-0">
                              <img
                                  src="/IMGElevate.png"
                                  alt="Elevate by IMG Academy"
                                  className="h-16 sm:h-20 w-auto object-contain"
                              />
                          </div>
                          <div className="flex-1 sm:border-l sm:border-line-strong sm:pl-9">
                              <p className="nt-kicker mb-3">The strategic frame</p>
                              <p className="text-xl sm:text-2xl text-ink leading-snug font-medium mb-3">
                                  Elevate is the channel. NCSA is the destination. The assessment is the proof.
                              </p>
                              <p className="text-base text-body leading-relaxed">
                                  Each Elevate academy deal becomes a hundreds-of-profiles-a-year subscription to NCSA,
                                  sold once at the institutional level instead of one family at a time -
                                  NCSA volume that doesn't depend on consumer marketing spend, a higher Elevate
                                  ASP, and a bundle that ships internationally without a US-only dependency.
                                  That's the play the EQT &times; Nord Anglia thesis was built to fund.
                              </p>
                          </div>
                      </div>
                  </div>
              </section>
          </>
        );

      case 'academy-plus':
        return (
          <>
              {/* HERO */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
                  <div className="max-w-3xl">
                      <div className="flex items-center gap-3 mb-6">
                          <img src="/IMGacademy+.png" alt="IMG Academy+" className="h-9 sm:h-10 w-auto object-contain" />
                      </div>
                      <h2 className="text-4xl sm:text-6xl font-semibold text-ink tracking-tightest leading-[1.02] mb-6">
                          Three in four athletes score below Great. Every one is an Academy+ lead.
                      </h2>
                      <p className="text-lg sm:text-xl text-body leading-relaxed">
                          The report shows a family where the athlete is today and what to work on next,
                          and IMG Academy+ mental performance coaching is one click away, with the coach
                          starting from the full report. About 75 to 80% of athletes score below Great, so
                          nearly every assessment is a warm lead for IMG's mental performance coaches. Testing
                          volume becomes coaching revenue.
                      </p>
                  </div>
              </section>

              <LeadGenReport />

              {/* THE NO-BRAINER */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center mb-10 sm:mb-12">
                      {/* Visual */}
                      <div className="md:col-span-5">
                          <div className="relative rounded-card overflow-hidden border border-line-strong bg-white max-w-sm md:max-w-none mx-auto">
                              <img
                                  src="/mindbody1.jpg"
                                  alt="Mind and body - the cognitive performance dimension Academy+ closes on"
                                  className="w-full h-auto block"
                                  loading="lazy"
                              />
                              <div
                                  className="absolute inset-0 pointer-events-none"
                                  style={{
                                      background:
                                          'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%), linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 18%, transparent 78%, rgba(0,0,0,0.55) 100%)',
                                  }}
                              />
                          </div>
                      </div>

                      {/* Copy */}
                      <div className="md:col-span-7">
                          <p className="nt-kicker mb-3">Why this is the no-brainer</p>
                          <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                              Support that starts with context, not a cold call.
                          </h3>
                          <p className="text-lg text-body leading-relaxed">
                              Academy+ outreach today starts without a read on what the athlete needs. The
                              assessment changes that. When a family asks for help, IMG's mental performance
                              coach starts the first session already knowing how the athlete handles pressure,
                              how they learn and how they like to be coached. The family chooses; IMG's staff
                              decide what is offered and how it is worded.
                          </p>
                      </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">3 in 4</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Athletes below Great, each a warm lead</p>
                          <p className="text-gray-brand text-sm leading-relaxed">Every family that opts in arrives with a Clutch Factor™ report and an NTerpret™ profile: how the athlete handles pressure, learns and communicates. The first session starts on the work, not on intake.</p>
                      </div>
                      <div className="bg-white p-6 sm:p-7">
                          <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest mb-2 tabular-nums">$0</p>
                          <p className="text-ink text-sm sm:text-base font-semibold mb-1">Added outreach cost</p>
                          <p className="text-gray-brand text-sm leading-relaxed">The assessment is already part of the NCSA profile, so the offer of support rides on something the family has already seen. No cold list, no new outbound spend.</p>
                      </div>
                  </div>
              </section>

              {/* THE RETEST CYCLE */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">Recurring revenue, three ways</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          The retest is the revenue.
                      </h3>
                      <p className="text-lg text-body leading-relaxed">
                          Three retest modes, each a billable event: the standard cycle every 6 to 12 months keeps
                          the profile current, a family-requested check-in is a paid add-on sold on the NCSA profile, and a
                          post-coaching check-in bundles with the Academy+ session fee. Every retest is consented
                          by the family, and none is sold as a way to raise a number.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-strong border border-line-strong rounded-card overflow-hidden">
                      {[
                          {
                              cadence: 'Every 6 to 12 months',
                              label: 'Standard cycle',
                              title: 'The annual-recurring baseline',
                              body: "Bundled into the profile. With the family's consent, the athlete retests every 6 to 12 months, so the Clutch Factor™ on the NCSA profile reflects who the athlete is now, not who they were two years ago.",
                              chip: 'text-body border-line-strong bg-chip',
                              bar: 'bg-ink',
                          },
                          {
                              cadence: 'Family-requested',
                              label: 'Check-in',
                              title: 'A read before a big decision',
                              body: "Before a showcase, a transfer or a commitment, a family can request a fresh read inside the cycle. Paid, sold on the NCSA profile, and positioned as information for the family, never as a second try at a better number.",
                              chip: 'text-body border-line-strong bg-chip',
                              bar: 'bg-ink/60',
                          },
                          {
                              cadence: 'Post-coaching',
                              label: 'Post-coaching check-in',
                              title: 'Check in after coaching',
                              body: "After an Academy+ session block, the athlete can check in. A change in score shows how the athlete answered the assessment; whether it carries onto the field is for the coach and the mental performance staff to judge in practice and games.",
                              chip: 'text-body border-line-strong bg-chip',
                              bar: 'bg-line-strong',
                          },
                      ].map((m) => (
                          <div key={m.label} className="bg-white p-6 sm:p-7 flex flex-col">
                              <span className={`block h-0.5 w-10 ${m.bar} rounded-full mb-4`} />
                              <p className="text-ink text-[15px] font-semibold tabular-nums mb-1">{m.cadence}</p>
                              <span className={`self-start inline-flex items-center px-2 py-0.5 rounded-pill border font-mono text-[10px] font-medium uppercase tracking-[0.16em] mb-4 ${m.chip}`}>
                                  {m.label}
                              </span>
                              <h4 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest mb-2 leading-snug">{m.title}</h4>
                              <p className="text-sm text-body leading-relaxed">{m.body}</p>
                          </div>
                      ))}
                  </div>

              </section>

              {/* THE ROUTING TIERS */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">The routing logic</p>
                      <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          Every score comes with a next step.
                      </h3>
                      <p className="text-lg text-body leading-relaxed">
                          Three Clutch tiers, three outbound motions. No new ops, no new CRM step - the routing
                          logic ships inside the profile.
                      </p>
                  </div>

                  <div className="space-y-3">
                      {[
                          {
                              range: 'Clutch 750+',
                              reportTier: 'Great + Elite',
                              label: 'Showcase',
                              barClass: 'bg-ink',
                              ringClass: 'border-line-strong bg-white',
                              tagClass: 'text-body border-line-strong bg-chip',
                              headline: 'Surface to college coaches.',
                              detail: "Promoted in the Coach Dashboard and Clutch Factor™ Leaderboard - the proof points Academy+ marketing leans on.",
                          },
                          {
                              range: 'Clutch 651-749',
                              reportTier: 'Average + Above Average',
                              label: 'Essentials nudge',
                              barClass: 'bg-ink/60',
                              ringClass: 'border-line-strong bg-white',
                              tagClass: 'text-body border-line-strong bg-chip',
                              headline: 'Route into IMG Academy+ Essentials.',
                              detail: "An in-app and email nudge surfaces the Essentials workshops that match the report, like Conquering Pre-Competition Anxiety: $120 a year, the low-ticket entry into the Academy+ catalog.",
                          },
                          {
                              range: 'Clutch 650 and under',
                              reportTier: 'Below Average',
                              label: '1-on-1 session offer',
                              barClass: 'bg-line-strong',
                              ringClass: 'border-line-strong bg-white',
                              tagClass: 'text-body border-line-strong bg-chip',
                              headline: 'Offer IMG Academy+ Personal Coach for mental performance.',
                              detail: "The family sees a development plan, not a verdict. If they want support, IMG Academy+ Personal Coach offers live 1-on-1 sessions with an IMG mental performance coach (packages from $799 for 6 sessions), who decide what is offered and how it is worded.",
                          },
                      ].map((tier) => (
                          <div key={tier.range} className={`rounded-card border ${tier.ringClass} p-5 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5`}>
                              <div className="shrink-0 flex flex-col sm:flex-col gap-2 sm:w-48">
                                  <span className={`h-0.5 w-10 ${tier.barClass} rounded-full hidden sm:block`} />
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:block">
                                      <p className="text-ink text-base sm:text-lg font-semibold tabular-nums">{tier.range}</p>
                                      <span className={`inline-flex items-center px-2 py-0.5 rounded-pill border font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${tier.tagClass} sm:mt-1`}>
                                          {tier.label}
                                      </span>
                                  </div>
                                  <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.16em] font-medium">Report tier &middot; {tier.reportTier}</p>
                              </div>
                              <div className="flex-1 sm:border-l sm:border-line-strong sm:pl-6">
                                  <h4 className="text-lg sm:text-xl font-semibold text-ink tracking-tightest mb-2 leading-snug">{tier.headline}</h4>
                                  <p className="text-sm sm:text-[15px] text-body leading-relaxed">{tier.detail}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </section>

              {/* CLOSER */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-9">
                          <div className="shrink-0">
                              <div className="w-14 h-14 rounded-card bg-chip border border-line-strong flex items-center justify-center">
                                  <Activity size={26} strokeWidth={1.8} className="text-ink" />
                              </div>
                          </div>
                          <div className="flex-1 sm:border-l sm:border-line-strong sm:pl-9">
                              <p className="nt-kicker mb-3">The strategic frame</p>
                              <p className="text-xl sm:text-2xl text-ink leading-snug font-medium mb-3">
                                  The assessment starts the conversation. NCSA is the channel. Academy+ is the revenue.
                              </p>
                              <p className="text-base text-body leading-relaxed">
                                  Families who want help arrive with context and intent, at no added outreach
                                  cost, and the retest cycle keeps every profile current. Demand for Academy+
                                  coaching grows with every NCSA profile created, and every offer is shaped by
                                  IMG's own mental performance staff.
                              </p>
                          </div>
                      </div>
                  </div>
              </section>
          </>
        );

      case 'economics':
        return <PricingCalculator />;

      case 'activation':
        return (
          <>
              {/* TRY IT TODAY - icing moment, leads the tab */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
                  <div className="rounded-card border border-ink bg-white p-7 sm:p-10">
                      <p className="nt-kicker mb-4">Try it today</p>
                      <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-5 max-w-3xl">
                          The assessment is live. Run it yourself in 60 seconds.
                      </h2>
                      <p className="text-lg text-body leading-relaxed mb-7 max-w-3xl">
                          Don't take the pitch at face value. Pick any of our 11 live sports, complete the
                          assessment from your phone, and see the actual report inside this prototype. No
                          commitment, no integration required - the experience IMG families would see is
                          something you can hold in your hand right now.
                      </p>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                          <button
                              onClick={() => setShowTestDrive(true)}
                              className="nt-btn-primary"
                          >
                              Run a live assessment <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" />
                          </button>
                          <p className="text-[12px] text-gray-brand leading-relaxed max-w-md">
                              Full NCSA backend integration (profile views, leaderboards, Coach Dashboard) is
                              the 60-day buildout below. The assessment is live now.
                          </p>
                      </div>
                  </div>
              </section>

              {/* THE 60-DAY DEAL + WHAT SHIPS */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="mb-10 sm:mb-12 max-w-2xl">
                      <p className="nt-kicker mb-3">The commitment</p>
                      <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                          60 days from signature. Every sport built and integrated.
                      </h2>
                      <p className="text-lg text-body leading-relaxed">
                          With a signed agreement, every NCSA and SportsRecruits sport ships in 60 days. 11 are
                          live today; the rest take roughly two days each on our backend. The calendar is the
                          whole differentiator.
                      </p>
                  </div>

                  <div className="bg-white border border-line-strong rounded-card p-7 sm:p-10 mb-6">
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
                          <div>
                              <p className="nt-kicker mb-3">Sport coverage timeline</p>
                              <p className="text-6xl sm:text-7xl font-semibold text-ink tracking-tightest leading-none mb-3 tabular-nums">60 days</p>
                              <p className="text-lg text-body leading-relaxed">
                                  from signature to <span className="text-ink font-medium">every sport, live and integrated</span>
                              </p>
                          </div>
                          <div className="grid grid-cols-3 gap-3 max-w-md sm:max-w-sm">
                              <div className="bg-chip border border-line-strong rounded-card p-3 text-center">
                                  <p className="text-2xl font-semibold text-ink tracking-tightest tabular-nums">11</p>
                                  <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.16em] mt-1">live today</p>
                              </div>
                              <div className="bg-chip border border-line-strong rounded-card p-3 text-center">
                                  <p className="text-2xl font-semibold text-ink tracking-tightest tabular-nums">~2d</p>
                                  <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.16em] mt-1">per new sport</p>
                              </div>
                              <div className="bg-chip border border-line-strong rounded-card p-3 text-center">
                                  <p className="text-2xl font-semibold text-ink tracking-tightest tabular-nums">0</p>
                                  <p className="font-mono text-[10px] text-gray-brand uppercase tracking-[0.16em] mt-1">build cost to NCSA</p>
                              </div>
                          </div>
                      </div>

                      <div className="pt-6 border-t border-line">
                          <p className="nt-kicker mb-4">What ships in 60 days</p>
                          <ul className="space-y-2.5">
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Every NCSA and SportsRecruits sport, live with a sport-specific assessment</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Native NCSA integration: Clutch Factor™ on every athlete card, Alignment Index inside match analysis</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Free Coach Dashboard launched: alignment-scored prospect pool across every profile</li>
                              <li className="text-[15px] text-body leading-relaxed flex gap-2.5"><Check size={17} strokeWidth={1.8} className="text-ink shrink-0 mt-0.5" /> Academy+ pathway live: an opt-in offer of support, with wording set by IMG's mental performance staff</li>
                          </ul>
                      </div>
                  </div>

              </section>

              {/* ON-CAMPUS BUNDLE - free assessment access for IMG's own programs */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <p className="nt-kicker mb-3">Bundled in the deal</p>
                      <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-5 max-w-3xl">
                          On-campus assessment access for IMG's programs. Included with the integration.
                      </h2>
                      <p className="text-base sm:text-lg text-body leading-relaxed max-w-3xl">
                          Once the integration is live, the same Clutch Factor™ and NTerpret™ assessments are
                          available across IMG's campus - boarding students and other people on campus - at
                          zero additional cost. Same instruments, same dashboard, same scoring engine,
                          deployed alongside IMG's existing mental performance staff. No separate SOW,
                          no per-seat invoice, no per-cohort negotiation.
                      </p>
                  </div>
              </section>

              {/* TECHNICAL FIT (with data ownership folded in) */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="max-w-3xl">
                      <p className="nt-kicker mb-3">Technical integration</p>
                      <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-4">
                          Built into NCSA, not bolted onto it.
                      </h2>
                      <p className="text-lg text-body leading-relaxed">
                          REST API + Single Sign-On + responsive embed. Roster sync via webhook. NTangible
                          handles all assessment delivery, scoring, retest scheduling, and routing logic. The
                          NCSA backend integration - Clutch Factor™ on athlete cards, Coach Dashboard wiring,
                          Alignment Index inside match analysis - is built out and finalized during the 60-day
                          window above.
                          <span className="text-ink font-medium"> IMG defines the schema, owns the records,
                          and controls family consent.</span> COPPA-aligned today; FERPA-aware data handling
                          for student records.
                      </p>
                  </div>
              </section>

              {/* THE MOAT - what an internal build can't ship */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-line-strong bg-white p-7 sm:p-10">
                      <p className="nt-kicker mb-3">The head start</p>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tightest leading-snug mb-5 max-w-3xl">
                          What an internal build can't ship.
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6">
                          <div>
                              <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">7,000+</p>
                              <p className="text-sm text-ink font-semibold mb-1">Assessments, 1.2M data points</p>
                              <p className="text-[12px] text-gray-brand leading-relaxed">Scored data across 40+ collegiate programs. A new build starts with none.</p>
                          </div>
                          <div>
                              <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">11</p>
                              <p className="text-sm text-ink font-semibold mb-1">Sports already in production</p>
                              <p className="text-[12px] text-gray-brand leading-relaxed">Scoring engine, retest pipeline, position-specific library - all live. Not a build plan.</p>
                          </div>
                          <div>
                              <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">10</p>
                              <p className="text-sm text-ink font-semibold mb-1">Published white papers</p>
                              <p className="text-[12px] text-gray-brand leading-relaxed">At ntangible.co/research, each with its sample and limits, and a manuscript in preparation for peer review.</p>
                          </div>
                          <div>
                              <p className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest tabular-nums mb-1">60d &middot; 18mo</p>
                              <p className="text-sm text-ink font-semibold mb-1">Integration vs. internal build</p>
                              <p className="text-[12px] text-gray-brand leading-relaxed">An internal build spends its first year and a half collecting the data we already have.</p>
                          </div>
                      </div>
                      <p className="text-base sm:text-lg text-ink leading-relaxed font-medium border-t border-line pt-5">
                          You're not buying software. You're buying time, a dataset and a research program already underway.
                      </p>
                  </div>
              </section>

              {/* HOW THIS STARTS - the explicit ask */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-24 sm:mb-32">
                  <div className="rounded-card border border-ink bg-white p-7 sm:p-10">
                      <p className="nt-kicker mb-3">How this starts</p>
                      <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tightest leading-[1.08] mb-5 max-w-3xl">
                          Pilot first. Then the full integration.
                      </h2>
                      <p className="text-base text-body leading-relaxed mb-7 max-w-3xl">
                          Get a feel for it before committing: a pilot group of NCSA athletes takes the
                          assessment, and NCSA sees how the data looks on a profile, in the coach view and in
                          Academy+ take-up. The Letter of Intent then starts the 60-day clock while the Master
                          Service Agreement is negotiated in parallel.
                      </p>

                      <ol className="space-y-4 mb-8">
                          <li className="flex gap-4">
                              <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-xs font-semibold tabular-nums">1</span>
                              <div>
                                  <p className="text-ink text-base font-semibold mb-0.5">Run the pilot</p>
                                  <p className="text-sm text-body leading-relaxed">
                                      A group of NCSA athletes in the sports NCSA picks take the assessment. Their
                                      reports go on their profiles, coaches see them in the coach view, and the
                                      below-Great athletes get the Academy+ offer. NCSA reads the data, the profile
                                      experience and the Academy+ take-up before deciding on scale.
                                  </p>
                              </div>
                          </li>
                          <li className="flex gap-4">
                              <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-xs font-semibold tabular-nums">2</span>
                              <div>
                                  <p className="text-ink text-base font-semibold mb-0.5">Sign the Letter of Intent</p>
                                  <p className="text-sm text-body leading-relaxed">
                                      Non-binding except for the wholesale tier, exclusivity through
                                      formal-contract negotiation, and confidentiality. Terms sent within 48
                                      hours of the pilot readout, with one IMG engineering point of contact named.
                                  </p>
                              </div>
                          </li>
                          <li className="flex gap-4">
                              <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-xs font-semibold tabular-nums">3</span>
                              <div>
                                  <p className="text-ink text-base font-semibold mb-0.5">Day 1 starts the 60-day clock</p>
                                  <p className="text-sm text-body leading-relaxed">
                                      NTangible begins sport buildout and backend integration immediately. The
                                      Master Service Agreement is finalized in parallel during the same window.
                                  </p>
                              </div>
                          </li>
                          <li className="flex gap-4">
                              <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-xs font-semibold tabular-nums">4</span>
                              <div>
                                  <p className="text-ink text-base font-semibold mb-0.5">First sport ships within 7 days of Letter of Intent signature</p>
                                  <p className="text-sm text-body leading-relaxed">
                                      Visible product in IMG's hands the same week.
                                  </p>
                              </div>
                          </li>
                      </ol>

                      <div className="rounded-card border border-line-strong bg-chip/50 p-5 sm:p-6 mb-7">
                          <p className="text-sm text-body leading-relaxed">
                              <span className="text-ink font-semibold">NTangible cost to NCSA until the integration goes live: $0.</span>
                              {' '}Billing only starts on the first completed assessment after launch.
                          </p>
                      </div>

                      <button
                          onClick={() => setShowBooking(true)}
                          className="nt-btn-primary"
                      >
                          Scope the pilot <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" />
                      </button>
                  </div>
              </section>
          </>
        );

      default:
        return null;
    }
  };

  const renderTabPager = () => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    const nextTab = TABS[currentIndex + 1];

    if (nextTab) {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <button
                onClick={() => handleTabChange(nextTab.id)}
                className="group w-full flex items-center justify-between gap-4 sm:gap-6 rounded-card border border-line-strong bg-white hover:border-ink nt-card-hover p-6 sm:p-8 transition-all text-left"
            >
                <div>
                    <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-1.5">
                        Next &middot; {String(currentIndex + 2).padStart(2, '0')} of {String(TABS.length).padStart(2, '0')}
                    </p>
                    <p className="text-xl sm:text-2xl font-semibold text-ink tracking-tightest">
                        {nextTab.label}
                    </p>
                </div>
                <span className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-ink text-white flex items-center justify-center transition-all group-hover:translate-x-0.5">
                    <ArrowRight size={22} strokeWidth={1.8} />
                </span>
            </button>
        </div>
      );
    }

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-card border border-ink bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
              <div className="max-w-md">
                  <p className="nt-kicker mb-1.5">
                      That's the full proposal
                  </p>
                  <p className="text-xl sm:text-2xl font-semibold text-ink tracking-tightest">
                      You've seen every section. Let's make it official.
                  </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                  <button
                      onClick={() => handleTabChange('coaches')}
                      className="nt-btn-ghost"
                  >
                      Back to start
                  </button>
                  <button
                      onClick={() => setShowBooking(true)}
                      className="nt-btn-primary"
                  >
                      Continue the conversation <ArrowRight size={15} strokeWidth={1.8} className="nt-arrow" />
                  </button>
              </div>
          </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-paper text-ink relative font-sans selection:bg-ink selection:text-white flex flex-col scroll-smooth ${showClutchReport || showNterpretReport ? 'h-screen overflow-hidden' : 'overflow-y-auto overflow-x-hidden'}`}>

      <style>{`
        .lp-tab-panel { animation: nt-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .lp-no-scrollbar::-webkit-scrollbar { display: none; }
        .lp-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Background texture - faint hairline stat-grid */}
      <div className="fixed inset-0 z-0 pointer-events-none nt-stat-grid"></div>

      {/* Header / Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 h-16 flex items-center justify-between backdrop-blur-md border-b border-line bg-paper/85">
          <div className="flex items-center gap-3">
              <Logo size="small" />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
              <PageSwitch current="ncsa" />
              <button
                  onClick={() => setShowBooking(true)}
                  className="nt-btn-primary !py-2 !px-4 !text-sm hidden sm:inline-flex"
              >
                  Send questions
              </button>
          </div>
      </nav>

      {/* Main Content Container */}
      <div className="relative z-10 w-full pt-28 sm:pt-32">

          {/* HERO SECTION */}
          <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20 text-center relative">
              <div className={`flex justify-center mb-7 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'} transition-all duration-700`}>
                  <img
                      src="/IMG.png"
                      alt="IMG Academy"
                      className="h-20 sm:h-24 w-auto object-contain"
                  />
              </div>
              <div className={`flex justify-center mb-8 ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
                  <div className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-pill border border-line-strong bg-white">
                      <img src="/ysbr.png" alt="Youth Sports Business Report" className="h-5 w-5 object-contain rounded-full" />
                      <span className="font-mono text-[10px] font-medium text-gray-brand uppercase tracking-[0.16em]">Youth Sports Business Report &middot; 2026 Rising Star Award</span>
                  </div>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tightest mb-6 leading-[1.02] text-ink">
                  A mental performance assessment in <span className="text-ink">every paid NCSA package.</span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-body max-w-3xl mx-auto mb-10 leading-relaxed">
                  One assessment a year for NCSA's 375,000 paid members, a $29 add-on for 4.5M free profiles,
                  and a lead engine for IMG Academy+: every athlete who scores below Great gets an offer of
                  coaching from IMG's mental performance coaches.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 max-w-md sm:max-w-none mx-auto">
                 <button
                    onClick={() => setShowTestDrive(true)}
                    className="nt-btn-primary nt-btn-hero w-full sm:w-auto"
                 >
                    Try the assessment <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" />
                 </button>

                 <button
                    onClick={() => setShowBooking(true)}
                    className="nt-btn-ghost nt-btn-hero w-full sm:w-auto"
                 >
                    Send questions
                 </button>
              </div>

              {/* Secondary Actions */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-8 mb-14 sm:mb-16">
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="nt-btn-link"
                  >
                      See a sample profile
                  </button>
                  <a
                    href={IMG_DASHBOARD_URL}
                    className="nt-btn-link"
                  >
                      Open IMG Academy's dashboard
                  </a>
                  <button
                    onClick={() => handleTabChange('economics')}
                    className="nt-btn-link"
                  >
                      Run the numbers
                  </button>
              </div>
          </section>

          {/* SOCIAL PROOF / TRUSTED TEAMS TICKER */}
          <div className="w-full mb-16 sm:mb-20">
              <TrustedTeams />
          </div>

          {/* 01 THE PRODUCT */}
          <AssessmentShowcase
              onViewNterpret={() => setShowNterpretReport(true)}
              onViewClutch={() => setShowClutchReport(true)}
          />

          {/* 02 HOW IT INTEGRATES */}
          <PartnerProperties />
          <TodayVsBuild />

          {/* 03 REVENUE CHANNELS + 04 MOCK PROJECTIONS */}
          <RevenueLines onOpenTab={handleTabChange} />

          <WhyNow />

          {/* RECRUITING CORRELATIONS (proof-of-value) */}
          <DashboardShots />

          <RecruitingCorrelations />

          <AboutNTangible />

          {/* INSET TABBED SECTION */}
          <div className="mb-24 sm:mb-32">
              {/* Section intro - signposts the shift from product/proof into deal arguments */}
              <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 sm:mb-12">
                  <p className="nt-kicker mb-3">Where the value lives</p>
                  <h2 className="text-4xl sm:text-5xl font-semibold text-ink tracking-tightest leading-[1.05] mb-4">
                      The five arguments for NCSA and IMG to integrate.
                  </h2>
                  <p className="text-lg text-body leading-relaxed max-w-3xl">
                      Coach moat. Distribution play. Academy+ lead engine. Economics. Rollout.
                  </p>
              </div>

              {/* Sticky inset tab bar */}
              <div
                  ref={tabSectionRef}
                  className="sticky top-16 z-40 scroll-mt-16 bg-paper/90 backdrop-blur-xl border-y border-line"
              >
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
                      <div className="overflow-x-auto lp-no-scrollbar">
                          <div className="inline-flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-pill border border-line-strong bg-white">
                              {TABS.map((t, i) => (
                                  <button
                                      key={t.id}
                                      onClick={() => handleTabChange(t.id)}
                                      className={`group shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-5 py-2.5 rounded-pill text-[13px] sm:text-sm font-semibold transition-colors duration-150 ease-nt whitespace-nowrap ${
                                          activeTab === t.id
                                              ? 'bg-ink text-white'
                                              : 'text-body hover:text-ink hover:bg-chip'
                                      }`}
                                  >
                                      <span className={`font-mono text-[11px] font-medium tabular-nums ${activeTab === t.id ? 'text-white/60' : 'text-gray-brand group-hover:text-ink'}`}>
                                          {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {t.label}
                                  </button>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>

              {/* Active tab panel */}
              <div key={activeTab} className="lp-tab-panel pt-12 sm:pt-16">
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gray-brand font-medium">
                          {TABS.find(t => t.id === activeTab)?.label}
                      </span>
                  </div>
                  {renderTabPanel()}
                  {renderTabPager()}
              </div>
          </div>

          {/* FINAL CTA - the page's one ink chapter break */}
          <section className="nt-ink-section py-20 md:py-28">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
                  <h2 className="text-4xl sm:text-5xl font-semibold text-paper tracking-tightest leading-[1.05] mb-5">
                      Ready when you are.
                  </h2>
                  <p className="text-lg text-paper/80 max-w-2xl mx-auto leading-relaxed mb-10">
                      Questions, comments, or ready to move to the Letter of Intent? Drop us a line and we'll
                      send the next step within 24 hours.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md sm:max-w-none mx-auto">
                      <button
                          onClick={() => setShowBooking(true)}
                          className="nt-btn-primary-inverse nt-btn-hero"
                      >
                          Continue the conversation <ArrowRight size={16} strokeWidth={1.8} className="nt-arrow" />
                      </button>
                      <button
                          onClick={() => setShowReportModal(true)}
                          className="nt-btn-ghost-inverse nt-btn-hero"
                      >
                          See a sample profile
                      </button>
                  </div>
              </div>
          </section>

      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-line bg-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
                  <div className="col-span-2 sm:col-span-1">
                      <Logo className="opacity-90 mb-4" size="small" />
                      <p className="text-sm text-gray-brand leading-relaxed">
                          An integration proposal for NCSA and IMG Academy+. The campus proposal is at <a href="/academy" className="underline hover:text-ink">/academy</a>.
                      </p>
                  </div>
                  <div>
                      <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-4">Proposal</p>
                      <ul className="space-y-2.5 text-sm">
                          <li><button onClick={() => handleTabChange('coaches')} className="text-body hover:text-ink transition-colors">For college coaches</button></li>
                          <li><button onClick={() => handleTabChange('elevate')} className="text-body hover:text-ink transition-colors">The Elevate Play</button></li>
                          <li><button onClick={() => handleTabChange('academy-plus')} className="text-body hover:text-ink transition-colors">The Academy+ Funnel</button></li>
                          <li><button onClick={() => handleTabChange('economics')} className="text-body hover:text-ink transition-colors">Economics</button></li>
                          <li><button onClick={() => handleTabChange('activation')} className="text-body hover:text-ink transition-colors">Activation &amp; rollout</button></li>
                      </ul>
                  </div>
                  <div>
                      <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-4">Explore</p>
                      <ul className="space-y-2.5 text-sm">
                          <li><button onClick={() => setShowTestDrive(true)} className="text-body hover:text-ink transition-colors">Sample assessments</button></li>
                          <li><button onClick={() => setShowReportModal(true)} className="text-body hover:text-ink transition-colors">Sample profile</button></li>
                      </ul>
                  </div>
                  <div>
                      <p className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em] mb-4">Talk to us</p>
                      <ul className="space-y-2.5 text-sm">
                          <li><button onClick={() => setShowBooking(true)} className="text-body hover:text-ink transition-colors">Continue the conversation</button></li>
                          <li><a href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3LjW05Oh31wfOjM-RObbAZ1bJvyab8zIrcm9zamfhpeK31Z9qIhp7FYDr-oKFLwkJqxrxYbzva" target="_blank" rel="noopener noreferrer" className="text-body hover:text-ink transition-colors">Contact NTangible</a></li>
                      </ul>
                  </div>
              </div>
              <div className="border-t border-line pt-6 mb-5 flex items-center justify-center sm:justify-start gap-3">
                  <img src="/ysbr.png" alt="Youth Sports Business Report" className="h-8 w-auto object-contain opacity-90" />
                  <span className="font-mono text-[11px] font-medium text-gray-brand uppercase tracking-[0.16em]">
                      2026 Rising Star Award &middot; Youth Sports Business Report
                  </span>
              </div>
              <div className="border-t border-line pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[11px] text-gray-brand uppercase tracking-[0.16em]">
                  <span>&copy; 2026 NTangible, Inc. - Proposal for IMG Academy</span>
                  <div className="flex gap-5">
                      <span>COPPA-aligned</span>
                      <span>Encrypted data</span>
                      <span>IMG Academy-branded</span>
                  </div>
              </div>
          </div>
      </footer>

      {/* Interactive Modals */}
      {showTestDrive && <TestDriveModal onClose={() => setShowTestDrive(false)} />}

      {showReportModal && (
        <SampleReportModal
            onClose={() => setShowReportModal(false)}
            onViewClutch={() => {
                setShowReportModal(false);
                setShowClutchReport(true);
            }}
            onViewNterpret={() => {
                setShowReportModal(false);
                setShowNterpretReport(true);
            }}
        />
      )}

      {showClutchReport && (
        <ClutchAssessment onBack={() => setShowClutchReport(false)} />
      )}

      {showNterpretReport && (
        <NTerpretAssessment onBack={() => setShowNterpretReport(false)} />
      )}

      {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}

    </div>
  );
};

export default LandingPage;
