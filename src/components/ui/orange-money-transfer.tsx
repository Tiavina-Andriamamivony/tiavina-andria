"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  Smartphone,
  X,
} from "lucide-react";

const RECIPIENT_NUMBER = "0326419754";
const RECIPIENT_DISPLAY = "+261 32 64 197 54";
const CONTACT_EMAIL = "tiavina.andriamamivony.pro@gmail.com";
const PRESET_AMOUNTS = [5_000, 10_000, 20_000, 50_000];

const STEP_LABELS = ["Amount", "Number", "Transfer", "Reference"] as const;
const STEP_TITLES = [
  "Choose an amount",
  "Recipient number",
  "Run the transfer",
  "Keep the SMS reference",
] as const;
const STEP_DESCRIPTIONS = [
  "Pick a preset or enter any amount in Ariary.",
  "Send the money to this Orange Money number.",
  "Copy the USSD shortcut or follow the menu on your phone.",
  "Orange Money sends a reference by SMS after the transfer.",
] as const;

type CopyField = "number" | "ussd" | null;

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

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "").slice(0, 9);
}

export function OrangeMoneyTransfer() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [amountInput, setAmountInput] = useState("10000");
  const [copiedField, setCopiedField] = useState<CopyField>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const amount = Number(amountInput || "0");
  const validAmount = Number.isSafeInteger(amount) && amount > 0;
  const ussdCode = validAmount ? ussdFor(amount) : "";

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function openDialog() {
    setStep(0);
    setCopiedField(null);
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }

  async function copyText(field: Exclude<CopyField, null>, text: string) {
    const copied = await writeClipboard(text);
    if (!copied) return;

    setCopiedField(field);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2000);
  }

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Orange Money transfer, ${formatAr(validAmount ? amount : 0)}`
  )}&body=${encodeURIComponent(
    `Hi Tiavina,\n\nI sent an Orange Money transfer of ${
      validAmount ? formatAr(amount) : ""
    } to ${RECIPIENT_DISPLAY}.\n\nTransaction reference:\n\n`
  )}`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-background px-5 text-sm font-medium text-accent transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
      >
        Send Orange Money
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <dialog
            ref={dialogRef}
            aria-labelledby="orange-money-title"
            aria-describedby="orange-money-description"
            className="orange-money-dialog inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-0 text-foreground shadow-2xl"
            onCancel={(event) => {
              event.preventDefault();
              closeDialog();
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeDialog();
              }
            }}
          >
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mono-label">Orange Money transfer</p>
                  <h2
                    id="orange-money-title"
                    className="mt-2 font-serif text-3xl leading-tight tracking-tight"
                  >
                    {STEP_TITLES[step]}
                  </h2>
                  <p
                    id="orange-money-description"
                    className="mt-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    {STEP_DESCRIPTIONS[step]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close transfer dialog"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ol
                className="mt-5 grid grid-cols-4 gap-2 border-b border-border pb-5"
                aria-label="Transfer steps"
              >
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
                        className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-medium transition-colors ${
                          complete
                            ? "border-accent bg-accent text-background"
                            : active
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-border bg-surface text-muted-foreground"
                        }`}
                      >
                        {complete ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-widest ${
                          active ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {label}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-5 min-h-56 rounded-xl border border-border bg-surface p-4 sm:p-5">
                {step === 0 && (
                  <div className="space-y-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="mono-label">Amount in Ariary</p>
                        <p className="mt-1 font-serif text-4xl leading-none tabular-nums">
                          {validAmount ? formatAr(amount) : "0 Ar"}
                        </p>
                      </div>
                      <p className="max-w-[10.5rem] text-right font-mono text-[10px] uppercase leading-relaxed tracking-widest text-muted-foreground">
                        Sent straight to my Orange Money number
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PRESET_AMOUNTS.map((preset) => {
                        const selected =
                          amount === preset &&
                          amountInput === String(preset);
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmountInput(String(preset))}
                            aria-pressed={selected}
                            className={`h-10 rounded-md border px-3 font-mono text-xs transition-colors ${
                              selected
                                ? "border-accent bg-accent text-background"
                                : "border-border bg-background text-foreground hover:border-accent/50 hover:text-accent"
                            }`}
                          >
                            {formatAr(preset)}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="orange-money-amount"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
                      >
                        Custom amount in Ariary
                      </label>
                      <input
                        id="orange-money-amount"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={amountInput}
                        onChange={(event) =>
                          setAmountInput(digitsOnly(event.target.value))
                        }
                        placeholder="15000"
                        className="h-11 w-full rounded-md border border-border bg-background px-3 font-mono text-base tabular-nums outline-none transition-colors focus:border-accent"
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Enter only digits. This page builds the USSD code and
                      does not start a payment by itself.
                    </p>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <Smartphone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          Recipient
                        </p>
                        <p className="font-serif text-2xl leading-tight">
                          Tiavintsoa Andriamamivony
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background p-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          Orange Money number
                        </p>
                        <p className="mt-1 font-mono text-xl tracking-wide">
                          032 64 197 54
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                          International: {RECIPIENT_DISPLAY}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText("number", RECIPIENT_NUMBER)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 font-mono text-xs transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {copiedField === "number" ? (
                          <Check className="h-3.5 w-3.5 text-accent" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedField === "number" ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <p className="text-sm leading-6 text-muted-foreground">
                      Orange Money asks for the number twice. Enter it, then
                      confirm the same number when the menu asks again.
                    </p>
                    <span role="status" aria-live="polite" className="sr-only">
                      {copiedField === "number" ? "Number copied" : ""}
                    </span>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          Amount
                        </p>
                        <p className="font-serif text-2xl leading-tight tabular-nums">
                          {formatAr(amount)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          Recipient
                        </p>
                        <p className="font-mono text-xs">{RECIPIENT_DISPLAY}</p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border bg-background p-4">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        USSD shortcut
                      </p>
                      <p className="break-all font-mono text-sm leading-relaxed">
                        {ussdCode}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => copyText("ussd", ussdCode)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-3 font-mono text-xs text-background transition-transform hover:scale-[1.02]"
                        >
                          {copiedField === "ussd" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedField === "ussd"
                            ? "Copied"
                            : "Copy USSD code"}
                        </button>
                        <a
                          href={`tel:${encodeURIComponent(ussdCode)}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 font-mono text-xs transition-colors hover:border-accent/50 hover:text-accent"
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                          Open dialer
                        </a>
                      </div>
                    </div>

                    <ol className="space-y-1.5 text-sm leading-6 text-muted-foreground">
                      <li>
                        <strong className="font-medium text-foreground">
                          1.
                        </strong>{" "}
                        Copy the code and dial it on your phone.
                      </li>
                      <li>
                        <strong className="font-medium text-foreground">
                          2.
                        </strong>{" "}
                        Check the recipient and the amount before you confirm.
                      </li>
                      <li>
                        <strong className="font-medium text-foreground">
                          3.
                        </strong>{" "}
                        Confirm with your Orange Money PIN.
                      </li>
                    </ol>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      If the shortcut does not open, dial #144#, choose
                      Transfer, enter the number twice, then enter{" "}
                      {formatAr(amount)}.
                    </p>
                    <span role="status" aria-live="polite" className="sr-only">
                      {copiedField === "ussd" ? "USSD code copied" : ""}
                    </span>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <dl className="space-y-2 rounded-xl border border-border bg-background p-4 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">Amount</dt>
                        <dd className="font-medium tabular-nums">
                          {formatAr(amount)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">Recipient</dt>
                        <dd className="font-mono text-xs">
                          {RECIPIENT_DISPLAY}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">Status</dt>
                        <dd className="font-medium">Not verified here</dd>
                      </div>
                    </dl>

                    <p className="text-sm leading-6 text-muted-foreground">
                      Orange Money sends a transaction reference by SMS. This
                      page cannot see or confirm the transfer. Keep the SMS and
                      email me the reference if you want a reply.
                    </p>

                    <a
                      href={mailtoHref}
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
                    >
                      <Mail className="h-4 w-4" />
                      Email the reference
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setStep((current) => Math.max(0, current - 1))}
                  disabled={step === 0}
                  className="inline-flex h-10 items-center gap-1 rounded-md px-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>

                {step < 2 && (
                  <button
                    type="button"
                    onClick={() => setStep((current) => current + 1)}
                    disabled={step === 0 && !validAmount}
                    className="inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-4 text-sm font-medium text-background transition-transform hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-40"
                  >
                    Continue
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}

                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-4 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
                  >
                    I sent the transfer
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}

                {step === 3 && (
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
