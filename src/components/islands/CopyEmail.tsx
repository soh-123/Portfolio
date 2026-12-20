import { useEffect, useRef, useState } from "react";
import { copyText, EMAIL } from "./copy";
import "./CopyEmail.css";

interface Props {
  email?: string;
  label?: string;
  copiedLabel?: string;
}

/** Pill button that copies the email (port of Framer CopyEmail.tsx). */
export default function CopyEmail({ email = EMAIL, label = "Copy email", copiedLabel = "Copied ✓" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await copyText(email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" className="copy-email" onClick={copy} aria-label={`Copy ${email}`}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
