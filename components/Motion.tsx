import React, { useEffect, useRef, useState } from 'react';

// Motion kit for the proposal pages: scroll reveals, count-ups and the Howie mascot.
// Pure CSS + IntersectionObserver. Everything falls back to static when reduced motion is on.

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True once the element has scrolled into view (stays true). */
export const useInView = <T extends HTMLElement>(threshold = 0.25) => {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (reduced() || !('IntersectionObserver' in window)) { setInView(true); return; }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);
    return { ref, inView };
};

/**
 * Page-level reveal: every section fades up as it scrolls in, and the cells of bordered
 * grids follow one after another. Call once per page.
 */
export const usePageReveal = () => {
    useEffect(() => {
        if (reduced() || !('IntersectionObserver' in window)) return;
        const root = document.getElementById('root');
        if (!root) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('nt-in'); io.unobserve(e.target); } });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
        const tag = () => {
            root.querySelectorAll<HTMLElement>('section:not(.nt-rv), footer:not(.nt-rv)').forEach(el => {
                if (el.closest('[data-no-reveal]')) return;
                el.classList.add('nt-rv');
                el.querySelectorAll<HTMLElement>(':scope .gap-px').forEach(grid => {
                    Array.from(grid.children).forEach((c, i) => {
                        (c as HTMLElement).classList.add('nt-rv-cell');
                        (c as HTMLElement).style.setProperty('--d', `${Math.min(i, 8) * 70}ms`);
                    });
                });
                io.observe(el);
            });
        };
        tag();
        const mo = new MutationObserver(tag);
        mo.observe(root, { childList: true, subtree: true });
        return () => { io.disconnect(); mo.disconnect(); };
    }, []);
};

/** Counts up to `to` when scrolled into view. Keeps prefix/suffix and thousands separators. */
export const CountUp = ({ to, prefix = '', suffix = '', duration = 1400, decimals = 0 }: { to: number; prefix?: string; suffix?: string; duration?: number; decimals?: number }) => {
    const { ref, inView } = useInView<HTMLSpanElement>(0.6);
    const [v, setV] = useState(reduced() ? to : 0);
    useEffect(() => {
        if (!inView || reduced()) { if (inView) setV(to); return; }
        let raf = 0; const t0 = performance.now();
        const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / duration);
            setV(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to, duration]);
    return <span ref={ref} className="tabular-nums">{prefix}{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
};

/** Howie, NTangible's line-art assistant mascot (same drawing as ntangible.co). */
export const HowieAvatar = ({ size = 64, className = '', strokeWidth = 5, live = false }: { size?: number; className?: string; strokeWidth?: number; live?: boolean }) => (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`${live ? 'nt-howie' : ''} ${className}`} role="img" aria-label="Howie, the NTangible assistant"
        fill="none" stroke="var(--nt-ink)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <line x1="60" y1="34" x2="60" y2="22" />
        <circle className="nt-howie-antenna" cx="60" cy="16" r="5" fill="var(--nt-ink)" stroke="none" />
        <rect x="18" y="56" width="12" height="20" rx="4" />
        <rect x="90" y="56" width="12" height="20" rx="4" />
        <rect x="30" y="34" width="60" height="56" rx="14" fill="var(--nt-white)" />
        <g className="nt-howie-eyes">
            <circle cx="48" cy="60" r="5.5" fill="var(--nt-ink)" stroke="none" />
            <circle cx="72" cy="60" r="5.5" fill="var(--nt-ink)" stroke="none" />
        </g>
        <path d="M46 72 Q60 84 74 72" strokeWidth={strokeWidth * 0.9} />
    </svg>
);

/** Small floating card for hero edges. Hidden below xl so it never crowds the headline. */
export const FloatChip = ({ className = '', slow = false, children }: { className?: string; slow?: boolean; children: React.ReactNode }) => (
    <div aria-hidden className={`hidden xl:block absolute ${className}`}>
        <div className={`${slow ? 'nt-float-slow' : 'nt-float'} rounded-card border border-line-strong bg-white px-4 py-3 shadow-[0_18px_40px_-24px_rgba(14,14,14,0.4)] text-left`}>{children}</div>
    </div>
);
const K = ({ children }: { children: React.ReactNode }) => <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-gray-brand mb-1">{children}</p>;
export const ChipLabel = K;
