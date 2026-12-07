const PATHS = {
  leaf: 'M5 21c7 0 14-7 14-16-9 0-16 7-16 14 0 1 .5 2 2 2zM5 21c3-3 6-7 8-11',
  heart: 'M12 20.5s-7.5-4.6-9.8-9.3C.7 7.6 2.6 4.5 6 4.3c2-.1 3.8 1 4.8 2.6C11.9 5.2 13.7 4.2 15.7 4.3c3.4.2 5.3 3.3 3.8 6.9C17.2 16 12 20.5 12 20.5z',
  bolt: 'M13 2 4 14h6l-1 8 9-12h-6l1-8z',
  bed: 'M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 18v2M21 18v2M6 9V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3',
  gem: 'M6 3h12l4 6-10 12L2 9z M2 9h20M8 3l4 6-4 12M16 3l-4 6 4 12',
  droplet: 'M12 2s7 7.6 7 12.5A7 7 0 0 1 5 14.5C5 9.6 12 2 12 2z',
  genderBoth: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 16v6M9 21h6M3 5h4M5 3v4',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  phone: 'M6.6 10.8a15.9 15.9 0 0 0 6.6 6.6l2.2-2.2a1.5 1.5 0 0 1 1.5-.4c1.4.5 2.9.8 4.4.9a1.5 1.5 0 0 1 1.4 1.5V21a1.5 1.5 0 0 1-1.5 1.5C10.5 22.5 1.5 13.5 1.5 2.5A1.5 1.5 0 0 1 3 1h3.8A1.5 1.5 0 0 1 8.3 2.4c.1 1.5.4 3 .9 4.4.2.5 0 1.1-.4 1.5l-2.2 2.5z',
  whatsapp: 'M12 2a10 10 0 0 0-8.6 15.2L2 22l5-1.3A10 10 0 1 0 12 2zM8.5 7.5c.3-.6.9-.6 1.3-.1l.9 1.3c.3.4.2.9-.1 1.2l-.5.5c-.2.2-.2.5 0 .8.8 1.2 1.9 2.1 3.2 2.7.3.1.5.1.7-.1l.5-.6c.3-.3.8-.4 1.2-.1l1.3.9c.5.4.5 1 .1 1.4-1 1-2.6 1.4-4 .8-2.4-1-4.4-3-5.4-5.4-.6-1.4-.2-3 .8-3.9z',
  chevronDown: 'M6 9l6 6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2l-5-4.9 6.9-1z',
  thumbsUp: 'M7 11v10H4V11zM7 11l4.5-8a2 2 0 0 1 3.5 1.3V9h4a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 18 20H9a2 2 0 0 1-2-2',
  mapPin: 'M12 22s7-7.4 7-12.5A7 7 0 1 0 5 9.5C5 14.6 12 22 12 22z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  check: 'M5 13l4 4 10-11',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  clock: 'M12 7v5l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  shield: 'M12 2l8 3.5v5.5c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5.5z',
  minus: 'M5 12h14',
  plus: 'M12 5v14M5 12h14',
  image: 'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3 17l5-5 3 3 4-5 6 7',
  fileText: 'M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM14 2v6h6M8 13h8M8 17h8M8 9h3',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
};

export function Icon({ name, className = 'w-5 h-5', solid = false }) {
  const d = PATHS[name];
  if (!d) return null;
  if (solid) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" className={className}>
        <path d={d} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

export function GoogleGMark({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.2 2.8-2.5 3.6v3h4.3c2.5-2.3 3.2-5.7 3.2-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1 8-2.9l-4.3-3c-1.1.8-2.6 1.3-3.7 1.3-3 0-5.5-2-6.4-4.7H1.1v3.1C3.1 21.3 7.2 24 12 24z" />
      <path fill="#FBBC05" d="M5.6 14.7c-.3-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5V6.6H1.1C.4 8.3 0 10.1 0 12s.4 3.7 1.1 5.4z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.7l3.8-3.6C18 .9 15.2 0 12 0 7.2 0 3.1 2.7 1.1 6.6l4.5 3.1c.9-2.7 3.4-4.9 6.4-4.9z" />
    </svg>
  );
}
