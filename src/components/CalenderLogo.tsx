export function CalendarLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="28" height="26" rx="4" fill="#112114" stroke="#3d6b47" strokeWidth="1.5" />
      <rect x="2" y="4" width="28" height="9" rx="4" fill="#b8964a" />
      <rect x="2" y="10" width="28" height="3" fill="#b8964a" />
      <rect x="9" y="1" width="3" height="7" rx="1.5" fill="#e4d9c0" />
      <rect x="20" y="1" width="3" height="7" rx="1.5" fill="#e4d9c0" />
      <rect x="7" y="17" width="4" height="4" rx="1" fill="#7a9c7e" />
      <rect x="14" y="17" width="4" height="4" rx="1" fill="#7a9c7e" />
      <rect x="21" y="17" width="4" height="4" rx="1" fill="#3d6b47" />
      <rect x="7" y="24" width="4" height="4" rx="1" fill="#3d6b47" />
      <rect x="14" y="24" width="4" height="4" rx="1" fill="#7a9c7e" />
    </svg>
  );
}