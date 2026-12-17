import { useEffect, useRef, useState } from "react";
import "./FoldSend.css";

type Stage = "ready" | "fold" | "wait" | "fly" | "done" | "error";

type FoldSendProps = {
  onSend?: () => Promise<boolean | void> | boolean | void;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
};

const folds = [
  [
    "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z",
    "M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z",
    "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z",
  ],
  ["M14 18 L27.5 4.5", "M12 15 L28 10", "M11 15.5 L29 12"],
  ["M14 18 L14 18 L14 18", "M12 15 L9 22 L15 18", "M11 15.5 L16 22 L17 14.5"],
];

export default function FoldSend({
  onSend,
  onSuccess,
  onError,
  label = "Send message",
  pendingLabel = "Sending",
  successLabel = "Sent",
  retryLabel = "Try again",
  background = "#242426",
  color = "#fafafa",
  successColor = "#8cd8b6",
  errorColor = "#f29b91",
  width = 166,
  height = 50,
  radius = 15,
  foldDuration = 480,
  flightDuration = 570,
  resetDelay = 1700,
  disabled = false,
  className = "",
}: FoldSendProps) {
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [stage, setStage] = useState<Stage>("ready");
  const [foldStep, setFoldStep] = useState(0);
  const lock = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const version = useRef(0);

  useEffect(() => () => {
    version.current += 1;
    window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (stage !== "fold" || reduce) {
      setFoldStep(stage === "ready" || stage === "done" || stage === "error" ? 0 : 2);
      return;
    }
    setFoldStep(0);
    const t1 = window.setTimeout(() => setFoldStep(1), Math.max(40, foldDuration * 0.35));
    const t2 = window.setTimeout(() => setFoldStep(2), Math.max(80, foldDuration * 0.72));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [stage, foldDuration, reduce]);

  const pending = stage === "fold" || stage === "wait" || stage === "fly";
  const done = stage === "done";
  const failed = stage === "error";
  const flying = stage === "fly";
  const text = done ? successLabel : failed ? retryLabel : pending ? pendingLabel : label;
  const foldMs = reduce ? 0 : Math.max(0, foldDuration);
  const flightMs = reduce ? 0 : Math.max(0, flightDuration);

  const send = () => {
    if (disabled || lock.current) return;
    lock.current = true;
    const token = ++version.current;
    const active = () => token === version.current;
    const later = (ms: number, fn: () => void) => {
      timer.current = window.setTimeout(() => {
        if (active()) fn();
      }, ms);
    };

    const finish = () => {
      setStage("done");
      later(Math.max(0, resetDelay), () => {
        setStage("ready");
        lock.current = false;
      });
      onSuccess?.();
    };

    let folded = false;
    let result: "pending" | "sent" | "failed" = "pending";
    let error: unknown;

    const settle = () => {
      if (!active() || !folded) return;
      if (result === "pending") {
        setStage("wait");
        return;
      }
      if (result === "failed") {
        lock.current = false;
        setStage("error");
        onError?.(error);
        return;
      }
      if (!flightMs) {
        finish();
        return;
      }
      setStage("fly");
      later(flightMs, finish);
    };

    setStage("fold");
    later(foldMs, () => {
      folded = true;
      settle();
    });

    Promise.resolve()
      .then(() => (active() ? onSend?.() : undefined))
      .then(
        (value) => {
          if (value === false) {
            if (active()) {
              lock.current = false;
              setStage("ready");
            }
            return;
          }
          result = "sent";
          settle();
        },
        (reason) => {
          error = reason;
          result = "failed";
          settle();
        },
      );
  };

  const glyph = Math.round(height * 0.46);
  const collapsed = pending;
  const dIndex = stage === "ready" || stage === "done" || stage === "error" ? 0 : stage === "fold" ? foldStep : 2;

  return (
    <button
      type="button"
      className={`fold-send${className ? ` ${className}` : ""}`}
      data-state={stage}
      disabled={disabled}
      aria-label={failed ? `Send failed. ${retryLabel}` : text}
      aria-disabled={disabled || pending || done}
      aria-busy={pending}
      onClick={send}
      style={{
        color: failed ? errorColor : color,
        width,
        height,
        borderRadius: Math.min(height / 2, radius),
        fontSize: Math.min(18, Math.max(13, height * 0.295)),
        cursor: disabled ? "not-allowed" : pending ? "progress" : "pointer",
        opacity: disabled ? 0.5 : 1,
        ["--fold-ms" as string]: `${foldMs}ms`,
        ["--flight-ms" as string]: `${flightMs}ms`,
      }}
    >
      <span
        aria-hidden="true"
        className="fold-send__surface"
        style={{
          background,
          width: collapsed ? height + 12 : width,
          borderRadius: collapsed ? Math.min(height / 2, radius + 4) : Math.min(height / 2, radius),
        }}
      />
      <span className="fold-send__row" aria-hidden="true">
        <span className="fold-send__tile" style={{ width: glyph, height: glyph }}>
          {failed || done ? (
            <svg
              className="fold-send__paper fold-send__status"
              viewBox="0 0 32 32"
              fill="none"
              stroke={failed ? errorColor : successColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.6"
            >
              {failed ? (
                <path d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13" />
              ) : (
                <path d="M5.5 16 L12.5 23 L26.5 9" />
              )}
            </svg>
          ) : (
            <>
              {flying && !reduce && (
                <svg aria-hidden="true" className="fold-send__trail" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeLinecap="round">
                  <path d="M-6 17 Q55 14 148 -114" strokeWidth="2" />
                  <path d="M2 23 Q45 22 103 -42" strokeWidth="1.5" />
                </svg>
              )}
              <span className={`fold-send__plane ${flying ? "is-flying" : ""} ${stage === "wait" ? "is-waiting" : ""}`}>
                <svg className="fold-send__paper" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round">
                  {folds.map((states, i) => (
                    <path
                      key={i}
                      d={states[dIndex]}
                      fill="currentColor"
                      fillOpacity={i === 2 ? (dIndex > 0 ? 0.29 : 0) : 0}
                      strokeWidth={i === 2 ? 1.45 : 2.15}
                      style={{ transition: `d ${foldMs}ms cubic-bezier(0.22,1,0.36,1), fill-opacity ${foldMs}ms ease` }}
                    />
                  ))}
                </svg>
              </span>
            </>
          )}
        </span>
        <span className="fold-send__label" style={{ width: collapsed ? 0 : "auto", opacity: collapsed ? 0 : 1 }}>
          <span className="fold-send__text" style={{ width: "max-content", maxWidth: Math.max(0, width - glyph - 24) }}>
            {text}
          </span>
        </span>
      </span>
      <span className="fold-send__sr" role="status">
        {pending ? pendingLabel : done ? successLabel : failed ? "Send failed" : ""}
      </span>
    </button>
  );
}
