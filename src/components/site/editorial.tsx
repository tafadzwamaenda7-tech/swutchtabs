import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type RevealVariant = "up" | "left" | "right" | "scale" | "blur" | "clip" | "none";

type RevealTag =
  | "div"
  | "section"
  | "li"
  | "article"
  | "figure"
  | "span"
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "ul"
  | "ol"
  | "dl"
  | "aside";

/**
 * Shared IntersectionObserver hook — reveals once, honours reduced motion,
 * and never hides elements that are already in or above the initial viewport.
 */
function useInView<T extends HTMLElement>(
  {
    threshold = 0.05,
    rootMargin = "0px 0px -4% 0px",
  }: { threshold?: number; rootMargin?: string } = {},
  once = true,
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const [armed, setArmed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight || 900;
    if (rect.top <= viewportH * 1.05) {
      setInView(true);
      return;
    }

    setArmed(true);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);

    const fallback = window.setTimeout(() => {
      setInView(true);
      io.disconnect();
    }, 1800);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [reduced, threshold, rootMargin, once]);

  return { ref, inView, armed, reduced };
}

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as: Tag = "div",
  threshold = 0.05,
  rootMargin = "0px 0px -4% 0px",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  as?: RevealTag;
  threshold?: number;
  rootMargin?: string;
}) {
  const { ref, inView, armed } = useInView<HTMLElement>({ threshold, rootMargin });

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-reveal={variant === "up" ? undefined : variant}
      data-hidden={armed && !inView ? "true" : undefined}
      className={cn("reveal", inView && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/**
 * Masked line reveal for display type. Wraps arbitrary markup so mixed
 * weights and accent spans stay intact, while the whole line rises into view.
 */
export function TextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "span",
  threshold = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
  threshold?: number;
}) {
  const { ref, inView, armed } = useInView<HTMLElement>({ threshold });

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-hidden={armed && !inView ? "true" : undefined}
      className={cn("text-reveal", inView && "is-in", className)}
    >
      <span style={{ transitionDelay: `${delay}ms` }}>{children}</span>
    </Tag>
  );
}

/** Reveals its direct children in sequence when scrolled into view. */
export function Stagger({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  threshold = 0.05,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
  threshold?: number;
}) {
  const { ref, inView, armed } = useInView<HTMLElement>({ threshold });

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-hidden={armed && !inView ? "true" : undefined}
      className={cn("stagger", inView && "is-in", className)}
      style={{ "--stagger-base": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * Quiet parallax for editorial media. Translates the element against scroll
 * with a rAF loop, disabled entirely for reduced-motion users.
 */
export function Parallax({
  children,
  className,
  speed = 0.08,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      el.style.setProperty("--parallax", `${Math.max(-48, Math.min(48, offset))}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, speed]);

  return (
    <div
      ref={ref}
      className={cn(
        "will-change-transform [transform:translate3d(0,var(--parallax,0px),0)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Counts up to `to` when scrolled into view, then holds.
 * Renders the final value immediately for reduced-motion users.
 */
export function CountUp({
  to,
  suffix = "",
  duration = 1400,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setValue(to);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setValue(to);
      return;
    }
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const ease = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(to * ease));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration, reduced]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value}
      {suffix}
    </span>
  );
}

/** Clean Apple-style eyebrow label used for metadata and section tags. */
export function Meta({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("eyebrow", className)}>{children}</span>;
}

type CTAVariant = "brand" | "dark" | "outline" | "soft" | "light" | "glass" | "hero" | "ghost";

const CTA_STYLES: Record<CTAVariant, string> = {
  brand:
    "bg-[#1D1D1F] text-white hover:bg-[#333336] shadow-xs transition-all duration-200 hover:-translate-y-0.5",
  dark:
    "bg-[#1D1D1F] text-white hover:bg-[#333336] shadow-xs transition-all duration-200 hover:-translate-y-0.5",
  outline:
    "border border-black/12 bg-white text-[#1D1D1F] hover:border-black/30 hover:bg-[#FAFAFC] transition-all duration-200 hover:-translate-y-0.5",
  soft:
    "bg-[#EBEBF0] text-[#1D1D1F] hover:bg-[#E2E2E8] transition-all duration-200",
  light:
    "border border-white/25 bg-white/12 text-white backdrop-blur-md hover:bg-white/20 hover:border-white/45 transition-all duration-200 hover:-translate-y-0.5",
  glass:
    "border border-white/25 bg-white/12 text-white backdrop-blur-md hover:bg-white/20 hover:border-white/45 transition-all duration-200 hover:-translate-y-0.5",
  hero:
    "bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] shadow-md transition-all duration-200 hover:-translate-y-0.5",
  ghost:
    "text-[#1D1D1F] hover:text-[#1D1D1F]/70 transition-colors duration-200",
};

const CTA_BASE =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.9375rem] font-medium disabled:pointer-events-none disabled:opacity-50";

export function CTALink({
  to,
  params,
  search,
  children,
  variant = "brand",
  className,
  arrow = false,
}: {
  to: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  search?: any;
  children: ReactNode;
  variant?: CTAVariant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      to={to}
      params={params}
      search={search}
      className={cn(CTA_BASE, CTA_STYLES[variant], className)}
    >
      {children}
      {arrow ? (
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </Link>
  );
}

/** Inline text link with a nudging arrow. */
export function ArrowLink({
  to,
  params,
  children,
  className,
  tone = "brand",
}: {
  to: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: any;
  children: ReactNode;
  className?: string;
  tone?: "brand" | "foreground" | "light";
}) {
  return (
    <Link
      to={to}
      params={params}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200",
        tone === "brand" && "text-[#0071E3] hover:text-[#005BB5]",
        tone === "foreground" && "text-[#1D1D1F] hover:text-[#0071E3]",
        tone === "light" && "text-white/85 hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
