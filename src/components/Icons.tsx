type P = { size?: number; className?: string; style?: React.CSSProperties };

const S = ({ size = 24, className, style, children }: P & { children: React.ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconShield = (p: P) => <S {...p}><path d="M12 3l7 3v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V6l7-3z" /><path d="m9 12 2 2 4-5" /></S>;
export const IconBuilding = (p: P) => <S {...p}><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /><path d="M9 9h.01M9 12h.01M9 15h.01M9 18h.01" /></S>;
export const IconPalette = (p: P) => <S {...p}><circle cx="13.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /><circle cx="17.5" cy="10.5" r=".7" fill="currentColor" stroke="none" /><circle cx="8.5" cy="7.5" r=".7" fill="currentColor" stroke="none" /><circle cx="6.5" cy="12.5" r=".7" fill="currentColor" stroke="none" /><path d="M12 2a10 10 0 1 0 2.7 19.6 2 2 0 0 0 1.6-3.2 2 2 0 0 1 1.6-3.2H20a2 2 0 0 0 2-2A10 10 0 0 0 12 2z" /></S>;
export const IconPeople = (p: P) => <S {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></S>;
export const IconGrid = (p: P) => <S {...p}><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></S>;
export const IconMenu = (p: P) => <S {...p}><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></S>;
export const IconClose = (p: P) => <S {...p}><path d="M6 6l12 12M18 6 6 18" /></S>;
export const IconArrowRight = (p: P) => <S {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></S>;
export const IconArrowLeft = (p: P) => <S {...p}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></S>;
export const IconArrowUp = (p: P) => <S {...p}><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></S>;
export const IconChevronDown = (p: P) => <S {...p}><path d="m6 9 6 6 6-6" /></S>;
export const IconChevronRight = (p: P) => <S {...p}><path d="m9 6 6 6-6 6" /></S>;
export const IconCheck = (p: P) => <S {...p}><path d="M20 6 9 17l-5-5" /></S>;
export const IconLock = (p: P) => <S {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></S>;
export const IconUser = (p: P) => <S {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></S>;
export const IconLogout = (p: P) => <S {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></S>;
export const IconCpu = (p: P) => <S {...p}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></S>;
export const IconMail = (p: P) => <S {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></S>;
export const IconPin = (p: P) => <S {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></S>;
export const IconGlobe = (p: P) => <S {...p}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></S>;
export const IconSpark = (p: P) => <S {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="M6.3 6.3 9 9M15 15l2.7 2.7M17.7 6.3 15 9M9 15l-2.7 2.7" /><circle cx="12" cy="12" r="2.4" /></S>;
export const IconLayers = (p: P) => <S {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 5 9-5" /></S>;
export const IconCertificate = (p: P) => <S {...p}><circle cx="12" cy="9" r="6" /><path d="m8.5 14.2-1.5 7 5-3 5 3-1.5-7" /><path d="m10 9 1.5 1.5L14.5 7.5" /></S>;
export const IconLandmark = (p: P) => <S {...p}><path d="M3 21h18" /><path d="M5 21V10M9 21V10M15 21V10M19 21V10" /><path d="M12 3 3 8h18L12 3Z" /><path d="M4 10h16" /></S>;
export const IconHandshake = (p: P) => <S {...p}><path d="m11 17 2 2a1 1 0 0 0 1.4 0l3.6-3.6a1 1 0 0 0 0-1.4l-2.3-2.3" /><path d="m14 14 2.5 2.5" /><path d="M3 10.5 7.5 6H11l3 3" /><path d="M21 10.5 16.5 6H14" /><path d="m3 10.5 4 4a1 1 0 0 0 1.4 0L10 13" /><path d="m21 10.5-4 4a1 1 0 0 1-1.4 0L14 13" /></S>;
export const IconShieldCheck = (p: P) => <S {...p}><path d="M12 3l7 3v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V6l7-3z" /><path d="m9 12 2 2 4-5" /></S>;
export const IconBolt = (p: P) => <S {...p}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" /></S>;
export const IconBook = (p: P) => <S {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5Z" /><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /></S>;
export const IconAlert = (p: P) => <S {...p}><circle cx="12" cy="12" r="10" /><path d="M12 7v6" /><path d="M12 17h.01" /></S>;
export const IconSearch = (p: P) => <S {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></S>;
export const IconCalendar = (p: P) => <S {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></S>;
export const IconTag = (p: P) => <S {...p}><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.4" /></S>;
export const IconPlay = (p: P) => <S {...p}><path d="M8 5.5v13l11-6.5-11-6.5Z" /></S>;
export const IconHome = (p: P) => <S {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></S>;
export const IconInfo = (p: P) => <S {...p}><circle cx="12" cy="12" r="10" /><path d="M12 11v5" /><path d="M12 8h.01" /></S>;
export const IconHelp = (p: P) => <S {...p}><circle cx="12" cy="12" r="10" /><path d="M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4" /><path d="M12 17.5h.01" /></S>;

export const FieldIcon = ({ name, size = 24, className }: { name: string; size?: number; className?: string }) => {
  if (name === 'shield') return <IconShield size={size} className={className} />;
  if (name === 'building') return <IconBuilding size={size} className={className} />;
  if (name === 'palette') return <IconPalette size={size} className={className} />;
  return <IconPeople size={size} className={className} />;
};
