"use client";

import { type ChangeEvent, type FC, useState } from "react";

type CodeDigitsInputProps = {
  id: string;
  name: string;
  value: string;
  setValue: (value: string) => void;
  isInvalid: boolean;
  isReadOnly: boolean;
};

const codeLength = 6;

// Two groups of three, the way authenticator apps show the code.
const boxIndexGroups = [
  [0, 1, 2],
  [3, 4, 5],
];

// Six boxes that only display the digits, over one real input stretched across them and
// made invisible. A single input keeps paste, phone autofill and password managers
// working, which separate inputs per digit tend to break. Submits once all six are in. No
// `pattern` check: a pasted "123 456" is still raw text when the form submits itself, so
// the browser would block it; the sign-in form keeps only the digits instead.
const CodeDigitsInput: FC<CodeDigitsInputProps> = ({
  id,
  name,
  value,
  setValue,
  isInvalid,
  isReadOnly,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const activeIndex = Math.min(value.length, codeLength - 1);

  const updateDigits = (event: ChangeEvent<HTMLInputElement>): void => {
    const digits = event.target.value
      .replaceAll(/\D/g, "")
      .slice(0, codeLength);
    setValue(digits);
    if (digits.length === codeLength) event.target.form?.requestSubmit();
  };

  const getBoxClassName = (index: number): string => {
    const isActive = isFocused && index === activeIndex;
    const borderClassName = isInvalid
      ? "border-red-700 dark:border-red-400"
      : "border-admin-dark/20 dark:border-admin-light/20";
    const outlineClassName = isActive
      ? "outline-2 outline-admin-accent dark:outline-admin-accent-dark"
      : "";
    return `flex h-12 flex-1 items-center justify-center rounded-md border bg-white font-mono text-xl dark:bg-admin-light/5 ${borderClassName} ${outlineClassName}`;
  };

  return (
    <div className="relative flex gap-4">
      {boxIndexGroups.map((boxIndexes) => (
        <div
          key={boxIndexes[0]}
          aria-hidden="true"
          className="flex flex-1 gap-2"
        >
          {boxIndexes.map((index) => (
            <span key={index} className={getBoxClassName(index)}>
              {value[index] ?? ""}
            </span>
          ))}
        </div>
      ))}
      {/* text-base keeps iOS from zooming in when the field gets focus. */}
      <input
        id={id}
        name={name}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        required
        autoFocus
        readOnly={isReadOnly}
        value={value}
        onChange={updateDigits}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-invalid={isInvalid || undefined}
        className="absolute inset-0 size-full cursor-text bg-transparent text-base text-transparent caret-transparent outline-none selection:bg-transparent"
      />
    </div>
  );
};

export default CodeDigitsInput;
