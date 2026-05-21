import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function BookOpenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 6.4c-1.4-1.1-3-1.7-5-1.7A3 3 0 0 0 4 7.7V17a3 3 0 0 1 3-3c2 0 3.6.6 5 1.7V6.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.4c1.4-1.1 3-1.7 5-1.7a3 3 0 0 1 3 3V17a3 3 0 0 0-3-3c-2 0-3.6.6-5 1.7V6.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 16v2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ClipboardQuestionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="6" y="4.5" width="12" height="16" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 4.6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M11.1 11.4a1.9 1.9 0 1 1 3.2 1.4c-.6.5-1.1 1-1.1 1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12.1" cy="17.1" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function LightbulbIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8.6 14.9c-.9-.7-2.1-2.2-2.1-4.4a5.5 5.5 0 1 1 11 0c0 2.2-1.2 3.7-2.1 4.4-.6.5-1 1.1-1 1.8v.3H9.6v-.3c0-.7-.4-1.3-1-1.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 19.2h4M10.7 21h2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
