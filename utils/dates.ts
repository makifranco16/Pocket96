const pad = (n: number) => String(n).padStart(2, '0');
export const localDateKey = (date = new Date()) => `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
export const isYesterday = (older: string, newer: string) => { const d = new Date(`${newer}T12:00:00`); d.setDate(d.getDate()-1); return localDateKey(d) === older; };
export const formatClock = (date: Date, clock24: boolean) => date.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', hour12:!clock24 });
export const formatDisplayDate = (date: Date) => date.toLocaleDateString([], { weekday:'short', day:'2-digit', month:'short' }).toUpperCase();
export const formatShortDate = (value: string | Date) => new Date(value).toLocaleDateString([], { month:'short', day:'2-digit', year:'numeric' }).toUpperCase();
export const formatShortTime = (value: string | Date, clock24=false) => new Date(value).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', hour12:!clock24 });
