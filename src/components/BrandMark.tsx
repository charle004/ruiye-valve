/** Simple geometric precision valve monogram mark for Ruiye Valve */
export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="33" height="33" rx="3" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
      <path d="M8 10H18.5C21.8 10 24 11.9 24 15C24 17.6 22.3 19.4 19.6 19.9L25.5 26H21.2L15.8 20.2H11.5V26H8V10ZM11.5 13V17.2H17.8C19.6 17.2 20.5 16.4 20.5 15.1C20.5 13.8 19.6 13 17.8 13H11.5Z" fill="currentColor" />
      <rect x="24.5" y="10" width="3.5" height="3.5" fill="#E85D1A" />
    </svg>
  );
}
