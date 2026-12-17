import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const VIDEOS = [
  "/swutchtabs_video_black_hand.mp4",
  "/tiktokio.com1797488777_F6ue68jkikIrh4Up0xci.mp4",
  "/tiktokio.com1797488813_Qrw9SBpeqwcy5ThnSjmh.mp4",
  "/tiktokio.com1797488874_SQTSDNn9yE630uNnbAE0.mp4",
  "/tiktokio.com1797488902_fKrIuqI360weJqpiwjsT.mp4",
  "/tiktokio.com1797488939_t5WOnJkGnj0JdZmEgzLp.mp4",
  "/tiktokio.com1797488979_K7nXhKwMxG8yhyE8jnqF.mp4",
] as const;

const TOTAL = VIDEOS.length;
const STORAGE_LAST = "st-last-ad";
const STORAGE_MUTED = "st-ads-muted";

/** Pick a random ad, avoiding the given indices so the same ad never runs twice in a row. */
function pickRandom(excludeA?: number | null, excludeB?: number | null): number {
  const blocked = new Set<number>();
  if (typeof excludeA === "number") blocked.add(excludeA);
  if (typeof excludeB === "number") blocked.add(excludeB);

  const pool: number[] = [];
  for (let i = 0; i < TOTAL; i++) {
    if (!blocked.has(i)) pool.push(i);
  }

  const candidates = pool.length > 0 ? pool : VIDEOS.map((_, i) => i);
  return candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
}

function readStoredIndex(): number | null {
  try {
    const parsed = Number(window.sessionStorage.getItem(STORAGE_LAST));
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < TOTAL) return parsed;
  } catch {
    // Storage can be unavailable; safe to ignore.
  }
  return null;
}

function writeStoredIndex(index: number) {
  try {
    window.sessionStorage.setItem(STORAGE_LAST, String(index));
  } catch {
    // Storage can be unavailable; safe to ignore.
  }
}

export function VideoAdsCarousel() {
  const [active, setActive] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [autoMuted, setAutoMuted] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [ratios, setRatios] = useState<Record<number, number>>({});
  const [fadeIn, setFadeIn] = useState(true);

  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<number | null>(null);
  const previousActiveRef = useRef<number | null>(null);
  const previousPathRef = useRef<string | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  // Choose the first ad and restore the visitor's sound preference on mount.
  useEffect(() => {
    let storedMuted = false;
    try {
      storedMuted = window.sessionStorage.getItem(STORAGE_MUTED) === "1";
    } catch {
      // Storage can be unavailable; safe to ignore.
    }

    setMuted(storedMuted);
    setActive(pickRandom(readStoredIndex()));
  }, []);

  useEffect(() => {
    if (active === null) return;
    if (activeRef.current !== null && activeRef.current !== active) {
      previousActiveRef.current = activeRef.current;
    }
    activeRef.current = active;
    writeStoredIndex(active);
    setFadeIn(false);
    const id = window.requestAnimationFrame(() => setFadeIn(true));
    return () => window.cancelAnimationFrame(id);
  }, [active]);

  // On every page change, switch to a fresh ad so the same one never follows the visitor.
  useEffect(() => {
    if (previousPathRef.current === null) {
      previousPathRef.current = pathname;
      return;
    }
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;

    const current = activeRef.current;
    if (current === null) return;
    setActive(pickRandom(current, previousActiveRef.current ?? readStoredIndex()));
  }, [pathname]);

  const safePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
    } catch (error) {
      // Ignore interruptions from pausing or switching ads mid-load.
      if (error instanceof DOMException && error.name === "AbortError") return;

      if (!video.muted) {
        // Browser blocked sound autoplay: play muted and offer sound.
        video.muted = true;
        setMuted(true);
        setAutoMuted(true);
        try {
          await video.play();
        } catch (retryError) {
          if (retryError instanceof DOMException && retryError.name === "AbortError") return;
        }
      }
    }
  }, []);

  const advance = useCallback(() => {
    setActive((current) => pickRandom(current, previousActiveRef.current));
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !muted;

    setMuted(nextMuted);
    setAutoMuted(false);
    try {
      window.sessionStorage.setItem(STORAGE_MUTED, nextMuted ? "1" : "0");
    } catch {
      // Storage can be unavailable; safe to ignore.
    }

    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) void safePlay();
    }
  };

  // Keep the element's muted property in sync with state (and new sources).
  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted, active]);

  // Play only the single visible ad, and only when on screen and tab is active.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduced) {
      video.pause();
      return;
    }

    if (inView && pageVisible) {
      void safePlay();
    } else {
      video.pause();
    }
  }, [active, inView, pageVisible, reduced, safePlay]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const nextIndex = useMemo(() => {
    if (active === null) return null;
    return pickRandom(active, previousActiveRef.current);
  }, [active]);

  const ratio = active !== null && ratios[active] ? ratios[active] : 9 / 16;
  const isLandscape = ratio >= 1;

  return (
    <section aria-label="Swutch Tab ads" className="border-t border-black/[0.06] bg-[#FCFCFD]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 md:py-14">
        <div className="flex min-h-[min(56svh,420px)] w-full items-center justify-center md:min-h-[min(64svh,600px)]">
          <div
            ref={wrapperRef}
            style={{ aspectRatio: String(ratio) }}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-[28px] bg-[#0B0D12] shadow-apple ring-1 ring-black/[0.08] transition-[width,aspect-ratio] duration-500 ease-out md:rounded-[34px]",
              isLandscape
                ? "max-h-[min(56svh,420px)] w-[min(92vw,760px)] md:max-h-[min(64svh,600px)]"
                : "h-[min(56svh,560px)] max-w-full md:h-[min(64svh,600px)]",
            )}
          >
            {active !== null ? (
              <>
                <video
                  key={active}
                  ref={videoRef}
                  src={VIDEOS[active]}
                  playsInline
                  preload="auto"
                  aria-label={`Swutch Tab ad ${active + 1}`}
                  onClick={() => {
                    const video = videoRef.current;
                    if (!video) return;
                    if (video.paused) void safePlay();
                    else video.pause();
                  }}
                  onLoadedMetadata={(event) => {
                    const { videoWidth, videoHeight } = event.currentTarget;
                    if (!videoWidth || !videoHeight || active === null) return;
                    const nextRatio = videoWidth / videoHeight;
                    setRatios((prev) =>
                      prev[active] === nextRatio
                        ? prev
                        : { ...prev, [active]: nextRatio },
                    );
                  }}
                  onEnded={advance}
                  onError={advance}
                  className={cn(
                    "size-full object-contain transition-opacity duration-500",
                    fadeIn || reduced ? "opacity-100" : "opacity-0",
                  )}
                />

                {/* Preload the next ad to avoid a dark gap between spots. */}
                {nextIndex !== null && nextIndex !== active ? (
                  <video
                    src={VIDEOS[nextIndex]}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
                  />
                ) : null}

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10 md:rounded-[34px]"
                />

                {autoMuted && muted ? (
                  <button
                    type="button"
                    onClick={toggleSound}
                    className="absolute left-1/2 top-4 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    <Volume2 className="size-4" aria-hidden />
                    Tap for sound
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={muted ? "Unmute ad" : "Mute ad"}
                  aria-pressed={!muted}
                  title={muted ? "Unmute" : "Mute"}
                  className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:scale-95"
                >
                  {muted ? (
                    <VolumeX className="size-[18px]" aria-hidden />
                  ) : (
                    <Volume2 className="size-[18px]" aria-hidden />
                  )}
                </button>
              </>
            ) : (
              <div className="size-full bg-[#0B0D12]" aria-hidden />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
