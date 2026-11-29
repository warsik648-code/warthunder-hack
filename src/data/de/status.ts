import { currentStatus } from '../status';

export const statusSeoDe = {
  title: 'Status unerkannt | War Thunder Hacks',
  description:
    'Aktueller unerkannt-Status von War Thunder Hacks. Lies die feste Wartungsnotiz, bevor du nach einem Spiel-, BattlEye- oder Viking-Patch ins Gefecht gehst.',
};

export const statusPageDe = {
  h1: 'Status unerkannt',
  lede: 'Diese Seite zeigt, ob War Thunder Hacks für ein Gefecht freigegeben ist. Zuerst der Status. Dann spielen. Die Daten darunter ändern sich nur, wenn wir eine neue Notiz veröffentlichen.',
} as const;

export const currentStatusDe = {
  state: currentStatus.state,
  label: currentStatus.state === 'green' ? 'Grün' : 'Neuaufbau',
  playLine:
    'Wenn der Status grün ist, kannst du ins Gefecht. Wenn wir neu aufbauen, warte auf die nächste Notiz.',
} as const;

export const statusLastReviewedDe = {
  iso: '2026-11-29',
  label: 'Zuletzt geprüft am 29. November 2026',
} as const;

export const statusNotesDe = [
  {
    title: 'Website- und Statusdokumentation — 29. November 2026',
    dateIso: '2026-11-29',
    dateLabel: '29. November 2026',
    body: 'Wir haben automatische Tagesstempel durch feste Wartungsnotizen ersetzt, erklärt, wie diese Seite zu lesen ist, und den Text an das Homepage-Update vom selben Tag angeglichen. Der Produktstatus bleibt grün, solange keine spätere Notiz etwas anderes sagt.',
  },
  {
    title: 'So funktionieren Notizen nach einem Patch',
    dateIso: '2026-11-29',
    dateLabel: '29. November 2026',
    body: 'Wenn ein Spiel-, BattlEye- oder Viking-Patch einen Neuaufbau braucht, ändern wir den Status oben und fügen hier eine datierte Notiz hinzu. Bis dahin gilt der grüne Zustand als aktuelles Spielsignal.',
  },
] as const;

export const statusRulesDe = [
  'Wenn der Status grün ist, kannst du ins Gefecht. Wenn wir neu aufbauen, warte auf die nächste Notiz.',
  'Prüfe diese Seite vor jedem Gefecht nach einem Patch.',
  'Monats- und Lebenszeit-Lizenzen bekommen Neuaufbauten, solange sie aktiv sind.',
  'Kein Cheat bleibt für immer unerkannt — zuerst der Status, dann spielen.',
  'Das Datum auf dieser Seite ist ein redaktionelles Prüfdatum, keine Live-Uhr.',
] as const;

export const statusChromeDe = {
  liveEyebrow: 'Aktueller Build',
  statusPrefix: 'Status:',
  notesEyebrow: 'Nach einem Patch',
  notesHeading: 'Notizen zum Neuaufbau',
  rulesEyebrow: 'Bevor du die Warteschlange öffnest',
  rulesHeading: 'So nutzt du diese Seite',
  closeHeading: 'Overlay holen',
  closeCopy:
    'Eine Lizenz für ESP, Zielhilfe, Radar und Wallhack. Prüfe diese Seite nach einem Patch und spiel nur, solange der Status grün ist.',
  supportLabel: 'Support erhalten',
} as const;
