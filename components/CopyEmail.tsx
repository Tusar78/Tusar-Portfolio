"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button className="icon-btn" aria-label="Copy email address"
      onClick={async () => { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
      {copied ? <Check size={16} className="accent" /> : <Copy size={16} />}
    </button>
  );
}
