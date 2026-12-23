/** Brand mark: a neural node network forming a stepping figure. */
export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 7.5 L11 15 L16 19 L21 15 Z M11 15 L8 24 M21 15 L24 24 M16 19 L16 25.5"
        fill="none"
        stroke="#0f5c5a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="5" r="3" fill="#0f5c5a" />
      <circle cx="11" cy="15" r="2.1" fill="#a8dccf" stroke="#0f5c5a" strokeWidth="1.4" />
      <circle cx="21" cy="15" r="2.1" fill="#a8dccf" stroke="#0f5c5a" strokeWidth="1.4" />
      <circle cx="16" cy="19" r="2.1" fill="#0f5c5a" />
    </svg>
  );
}
