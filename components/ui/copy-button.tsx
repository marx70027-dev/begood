"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string;
  className?: string;
}

export default function CopyButton({ value, className }: CopyButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border/60 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground/50 transition-colors hover:text-foreground hover:bg-foreground/5 cursor-pointer",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="size-3" aria-hidden="true" />
          {t.copiedLabel}
        </>
      ) : (
        <>
          <Copy className="size-3" aria-hidden="true" />
          {t.copyLabel}
        </>
      )}
    </button>
  );
}
