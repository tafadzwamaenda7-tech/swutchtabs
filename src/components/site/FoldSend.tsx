import { useEffect, useRef, useState } from "react";
import { CheckCircle2, LoaderCircle, RefreshCcw, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import "./FoldSend.css";

type Stage = "ready" | "fold" | "wait" | "fly" | "done" | "error";

type FoldSendProps = {
  onSend?: () => Promise<void | false> | void | false;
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
  icon?: "send" | "whatsapp" | "mail" | "copy";
  type?: "button" | "submit";
};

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
  icon = "send",
  type = "button",
}: FoldSendProps) {
  const [stage, setStage] = useState<Stage>("ready");
  const lock = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const version = useRef(0);

  useEffect(() => () => {
    version.current += 1;
    window.clearTimeout(timer.current);
  }, []);

  const pending = stage === "fold" || stage === "wait" || stage === "fly";
  const done = stage === "done";
  const failed = stage === "error";
  const text = done ? successLabel : failed ? retryLabel : pending ? pendingLabel : label;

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
      if (!flightDuration) {
        finish();
        return;
      }
      setStage("fly");
      later(flightDuration, finish);
    };

    setStage("fold");
    later(Math.max(0, foldDuration), () => {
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

  const Icon =
    failed ? RefreshCcw :
    done ? CheckCircle2 :
    pending ? LoaderCircle :
    Send;

  return (
    <button
      type={type}
      className={cn("fold-send", className)}
      data-state={stage}
      data-busy={pending ? "true" : "false"}
      disabled={disabled}
      aria-label={failed ? `Send failed. ${retryLabel}` : text}
      aria-disabled={disabled || pending || done}
      aria-busy={pending}
      onClick={send}
      style={{
        background: failed ? "transparent" : background,
        color: failed ? errorColor : done ? "#1D1D1F" : color,
        width,
        height,
        borderRadius: Math.min(height / 2, radius),
        fontSize: Math.min(16, Math.max(13, height * 0.3)),
        cursor: disabled ? "not-allowed" : pending ? "progress" : "pointer",
        opacity: disabled ? 0.55 : 1,
        boxShadow: failed ? "inset 0 0 0 1px rgba(0,0,0,0.12)" : "0 1px 2px rgba(0,0,0,0.06)",
        border: failed ? "1px solid rgba(0,0,0,0.12)" : "1px solid transparent",
        ...(done ? { background: "rgba(52,199,89,0.12)", color: "#1D1D1F", boxShadow: "inset 0 0 0 1px rgba(52,199,89,0.25)" } : {}),
      }}
    >
      <span className="fold-send__row" aria-hidden="true">
        <span className="fold-send__icon">
          <Icon className={cn("size-[18px]", pending && "animate-spin")} />
        </span>
        <span className="fold-send__label">{text}</span>
      </span>
      <span className="fold-send__sr" role="status">
        {pending ? pendingLabel : done ? successLabel : failed ? "Send failed" : ""}
      </span>
    </button>
  );
}
