"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Copy,
} from "lucide-react";

const RECIPIENT_NUMBER = "0326419754";
const RECIPIENT_DISPLAY = "+261 32 64 197 54";

type BuyMeCoffeeTone = "light" | "outline" | "accent";

type BuyMeCoffeeProps = {
  href: string;
  tone?: BuyMeCoffeeTone;
  actionLabel?: string;
};

const TONE_CLASSES: Record<BuyMeCoffeeTone, string> = {
  light: "bg-[#ebedef] text-[#8f240d] hover:scale-[1.03]",
  outline:
    "border border-[#ebedef]/35 text-[#ebedef] hover:border-[#ebedef]/70 hover:bg-[#ebedef]/10",
  accent: "bg-[#8f240d] text-[#ebedef] hover:scale-[1.03]",
};

export function BuyMeCoffee({
  href,
  tone = "light",
  actionLabel = "Buy me a coffee",
}: BuyMeCoffeeProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-transform ${TONE_CLASSES[tone]}`}
    >
      <Coffee className="h-4 w-4" />
      {actionLabel}
    </a>
  );
}

function formatAr(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Ar`;
}

function ussdFor(amount: number): string {
  return `#144*1*1*${RECIPIENT_NUMBER}*${RECIPIENT_NUMBER}*${amount}*2#`;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the textarea path when clipboard access is blocked.
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}

const STEP_LABELS = ["Amount", "Number", "Transfer"] as const;

type CopyField = "number" | "code" | null;

export function CoffeeTip() {
  const [step, setStep] = useState(0);
  const [amountInput, setAmountInput] = useState("10000");
  const [copiedField, setCopiedField] = useState<CopyField>(null);
  const timerRef = useRef<number | null>(null);

  const amount = Number(amountInput || "0");
  const validAmount = Number.isSafeInteger(amount) && amount > 0;
  const ussdCode = validAmount ? ussdFor(amount) : "";

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function copyText(field: Exclude<CopyField, null>, text: string) {
    const ok = await writeClipboard(text);
    if (!ok) return;

    setCopiedField(field);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      timerRef.current = null;
    }, 2000);
  }

  return (
    <div className="mt-4 border-t border-[#cdd2d6] pt-4">
      <ol className="grid grid-cols-3 gap-2" aria-label="Tip steps">
        {STEP_LABELS.map((label, index) => {
          const complete = index < step;
          const active = index === step;
          return (
            <li
              key={label}
              className="flex flex-col items-center gap-1.5"
              aria-current={active ? "step" : undefined}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium ${
                  complete || active
                    ? "border-[#8f240d] bg-[#8f240d] text-[#ebedef]"
                    : "border-[#cdd2d6] bg-[#f6f7f8] text-[#5a5852]"
                }`}
              >
                {complete ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-widest ${
                  active ? "text-[#1b1a18]" : "text-[#5a5852]"
                }`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 min-h-36 rounded-xl border border-[#cdd2d6] bg-[#f6f7f8] p-4">
        {step === 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="coffee-tip-amount"
                className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]"
              >
                Amount in Ariary
              </label>
              <span className="font-serif text-2xl tabular-nums">
                {validAmount ? formatAr(amount) : "0 Ar"}
              </span>
            </div>
            <input
              id="coffee-tip-amount"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={amountInput}
              onChange={(event) =>
                setAmountInput(
                  event.target.value.replace(/\D/g, "").slice(0, 9)
                )
              }
              placeholder="10000"
              className="h-10 w-full rounded-md border border-[#cdd2d6] bg-white px-3 font-mono text-sm tabular-nums outline-none focus:border-[#8f240d]"
            />
            <p className="text-xs leading-relaxed text-[#5a5852]">
              Enter any whole amount in Ariary.
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]">
              Send the tip to
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#cdd2d6] bg-white p-3">
              <div>
                <p className="font-mono text-lg tracking-wide">032 64 197 54</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#5a5852]">
                  {RECIPIENT_DISPLAY}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText("number", RECIPIENT_NUMBER)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#cdd2d6] bg-[#f6f7f8] px-3 font-mono text-[11px] transition-colors hover:border-[#8f240d]/50 hover:text-[#8f240d]"
              >
                {copiedField === "number" ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedField === "number" ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#5a5852]">
              Orange Money asks for the number twice. Enter 032 64 197 54,
              then confirm it again.
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]">
                  Amount
                </p>
                <p className="font-serif text-2xl leading-tight tabular-nums">
                  {formatAr(amount)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]">
                  Recipient
                </p>
                <p className="font-mono text-xs">{RECIPIENT_DISPLAY}</p>
              </div>
            </div>
            <div className="rounded-lg border border-[#cdd2d6] bg-white p-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]">
                Orange Money USSD code
              </p>
              <p className="mt-1 break-all font-mono text-sm leading-relaxed">
                {ussdCode}
              </p>
              <button
                type="button"
                onClick={() => copyText("code", ussdCode)}
                className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-[#8f240d] px-3 font-mono text-[11px] text-[#ebedef] transition-transform hover:scale-[1.03]"
              >
                {copiedField === "code" ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedField === "code" ? "Copied" : "Copy code"}
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#5a5852]">
              Dial this code on your phone and confirm the transfer. If it does
              not open, dial #144# and use the transfer menu. Orange Money
              sends the SMS reference; this page cannot confirm the transfer.
            </p>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
          className="inline-flex h-9 items-center gap-1 rounded-md px-2 font-mono text-[11px] uppercase tracking-widest text-[#5a5852] transition-colors hover:text-[#1b1a18] disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {step < 2 ? (
          <button
            type="button"
            onClick={() => setStep((current) => current + 1)}
            disabled={step === 0 && !validAmount}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#8f240d] px-4 text-sm font-medium text-[#ebedef] transition-transform hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-40"
          >
            Continue
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#5a5852]">
            Step 3 of 3
          </span>
        )}
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copiedField === "number"
          ? "Number copied"
          : copiedField === "code"
            ? "USSD code copied"
            : ""}
      </span>
    </div>
  );
}
