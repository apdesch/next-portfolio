"use client";

import { type FC, useState } from "react";

type CopyButtonProps = { text: string; label: string };

const copiedMessageMilliseconds = 2000;

// Copies text such as a file's address, ready to paste elsewhere.
const CopyButton: FC<CopyButtonProps> = ({ text, label }) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyText = async (): Promise<void> => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), copiedMessageMilliseconds);
  };

  return (
    <button
      type="button"
      onClick={copyText}
      className="text-sm font-medium text-admin-accent hover:underline dark:text-admin-accent-dark"
    >
      {/* Announced to screen readers when it changes to "Copied". */}
      <span aria-live="polite">{isCopied ? "Copied" : label}</span>
    </button>
  );
};

export default CopyButton;
