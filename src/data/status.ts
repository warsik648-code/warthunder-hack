export type BuildStatus = 'green' | 'rebuilding';

export const statusSeo = {
  title: 'Undetected Status | War Thunder Hacks',
  description:
    'Current War Thunder Hacks undetected status. Read the latest fixed maintenance note before you battle after a game, BattlEye, or Viking patch.',
};

export const statusPage = {
  h1: 'Undetected status',
  lede: 'This page records whether War Thunder Hacks is cleared for a match right now. Status comes first. Play second. Dates below change only when we publish a new note.',
} as const;

export const currentStatus: {
  state: BuildStatus;
  label: string;
  playLine: string;
} = {
  state: 'green',
  label: 'Green',
  playLine:
    'If Status is green, you can battle. If we are rebuilding, wait for the next note.',
};

/** Fixed editorial stamp shown in HTML. Update only when notes change. */
export const statusLastReviewed = {
  iso: '2026-11-29',
  label: 'Last reviewed November 29, 2026',
} as const;

export const statusNotes = [
  {
    title: 'Website and status documentation — November 29, 2026',
    dateIso: '2026-11-29',
    dateLabel: 'November 29, 2026',
    body: 'We replaced automatic daily date stamps with fixed maintenance notes, clarified how to read this page, and aligned the wording with the homepage update published the same day. Product status remains green unless a later note says otherwise.',
  },
  {
    title: 'How patch notes work',
    dateIso: '2026-11-29',
    dateLabel: 'November 29, 2026',
    body: 'When a War Thunder, BattlEye, or Viking patch needs a rebuild, we change the status above and add a dated note here. Until that happens, treat the green state as the current play signal.',
  },
] as const;

export const statusRules = [
  'If Status is green, you can battle. If we are rebuilding, wait for the next note.',
  'Check this page before every battle after a patch.',
  'Monthly and lifetime licenses get rebuilds while active.',
  'No cheat stays undetected forever — status first, then play.',
  'The date on this page is an editorial review date, not a live clock.',
] as const;
