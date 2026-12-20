import { useEffect, useRef, useState, type ReactNode } from "react";
import { copyText, EMAIL } from "./copy";
import "./CopyEmailIcon.css";

interface Props {
  email?: string;
  /** Visible content, usually an icon (passed as Astro slot). */
  children?: ReactNode;
}

/**
 * Port of the Framer code override `withCopyEmail` (CopyOnClick.tsx):
 * wraps an icon so clicking it copies the email and shows a "Copied ✓" note.
 */
export default function CopyEmailIcon({ email = EMAIL, children }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await copyText(email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <span className="copy-icon">
      <button type="button" className="copy-icon__btn" onClick={copy} aria-label={`Copy email address ${email}`} title="Copy email">
        {children}
      </button>
      <span className="copy-icon__note" aria-live="polite" data-visible={copied}>
        {copied ? "Copied ✓" : ""}
      </span>
    </span>
  );
}
