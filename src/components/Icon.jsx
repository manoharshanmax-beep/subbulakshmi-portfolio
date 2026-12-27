const d = {
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-8 9a8 8 0 0116 0',
  cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  book: 'M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zv14',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  mic: 'M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM6 11a6 6 0 0012 0M12 17v4',
  compass: 'M12 21a9 9 0 100-18 9 9 0 000 18zM15 9l-2 4-4 2 2-4z',
  pen: 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',
  play: 'M3 6h18v12H3zM10 9l5 3-5 3z',
  screen: 'M3 4h18v12H3zM8 21h8M12 16v5',
  award: 'M12 14a5.5 5.5 0 100-11 5.5 5.5 0 000 11zM8.5 13L7 21l5-3 5 3-1.5-8',
  spark: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  building: 'M4 21V9l8-5 8 5v12M2 21h20M9 21v-6h6v6',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  close: 'M5 5l14 14M19 5L5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  up: 'M12 20V4M6 10l6-6 6 6',
}
export default function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[name]} /></svg>
}
