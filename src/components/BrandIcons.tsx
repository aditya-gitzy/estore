export function TelegramLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#229ED9" />
      <path
        d="M17.3 7.6L15.1 17.5C14.95 18.2 14.5 18.38 13.9 18.05L10.6 15.6L9.0 17.15C8.82 17.33 8.67 17.48 8.33 17.48L8.57 14.1L14.7 8.56C14.97 8.32 14.64 8.19 14.28 8.43L6.7 13.2L3.43 12.18C2.72 11.96 2.7 11.47 3.58 11.13L16.35 6.21C16.95 5.99 17.47 6.35 17.3 7.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M16.9 14.4C16.65 14.27 15.4 13.66 15.17 13.57C14.94 13.49 14.77 13.45 14.6 13.7C14.43 13.95 13.95 14.52 13.8 14.69C13.66 14.86 13.51 14.88 13.26 14.75C13.01 14.62 12.2 14.36 11.24 13.5C10.5 12.84 10 12.02 9.85 11.77C9.7 11.52 9.83 11.38 9.96 11.26C10.07 11.15 10.21 10.97 10.34 10.82C10.46 10.67 10.5 10.57 10.59 10.4C10.67 10.23 10.63 10.08 10.57 9.96C10.51 9.83 10 8.6 9.8 8.1C9.6 7.62 9.39 7.68 9.24 7.67H8.76C8.59 7.67 8.32 7.73 8.09 7.98C7.86 8.23 7.21 8.84 7.21 10.08C7.21 11.32 8.11 12.52 8.24 12.69C8.37 12.86 10.02 15.41 12.55 16.5C13.15 16.76 13.62 16.92 13.99 17.04C14.6 17.23 15.15 17.2 15.59 17.14C16.08 17.07 17.1 16.52 17.31 15.92C17.52 15.32 17.52 14.81 17.46 14.7C17.4 14.59 17.23 14.52 16.9 14.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-grad)" />
      <rect x="6" y="6" width="12" height="12" rx="3.5" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.8" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="15.8" cy="8.2" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

export function YouTubeLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
      <path d="M10 9L15.8 12L10 15V9Z" fill="#FFFFFF" />
    </svg>
  );
}
