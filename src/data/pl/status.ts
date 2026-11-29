import { currentStatus } from '../status';

export const statusSeoPl = {
  title: 'Status wykrywalności | War Thunder Hacks',
  description:
    'Aktualny status wykrywalności War Thunder Hacks. Przeczytaj stałą notatkę serwisową przed bitwą po patchu gry, BattlEye albo Viking.',
};

export const statusPagePl = {
  h1: 'Status wykrywalności',
  lede: 'Ta strona pokazuje, czy War Thunder Hacks jest dopuszczony do bitwy. Najpierw status. Potem gra. Daty poniżej zmieniają się tylko wtedy, gdy publikujemy nową notatkę.',
} as const;

export const currentStatusPl = {
  state: currentStatus.state,
  label: currentStatus.state === 'green' ? 'Zielony' : 'Przebudowa',
  playLine:
    'Jeśli status jest zielony, możesz wejść do bitwy. Jeśli trwa przebudowa, czekaj na następną notatkę.',
} as const;

export const statusLastReviewedPl = {
  iso: '2026-11-29',
  label: 'Ostatni przegląd: 29 listopada 2026',
} as const;

export const statusNotesPl = [
  {
    title: 'Dokumentacja strony i statusu — 29 listopada 2026',
    dateIso: '2026-11-29',
    dateLabel: '29 listopada 2026',
    body: 'Zastąpiliśmy automatyczne dzienne daty stałymi notatkami serwisowymi, wyjaśniliśmy jak czytać tę stronę i dopasowaliśmy treść do aktualizacji strony głównej z tego samego dnia. Status produktu pozostaje zielony, dopóki późniejsza notatka nie powie inaczej.',
  },
  {
    title: 'Jak działają notatki po patchu',
    dateIso: '2026-11-29',
    dateLabel: '29 listopada 2026',
    body: 'Gdy patch gry, BattlEye albo Viking wymaga przebudowy, zmieniamy status powyżej i dodajemy tu datowaną notatkę. Do tego czasu traktuj zielony stan jako aktualny sygnał do gry.',
  },
] as const;

export const statusRulesPl = [
  'Jeśli status jest zielony, możesz wejść do bitwy. Jeśli trwa przebudowa, czekaj na następną notatkę.',
  'Sprawdzaj tę stronę przed każdą bitwą po patchu.',
  'Licencje miesięczne i dożywotnie dostają przebudowy, dopóki są aktywne.',
  'Żaden cheat nie zostaje niewykrywalny na zawsze — najpierw status, potem gra.',
  'Data na tej stronie to data przeglądu redakcyjnego, nie żywy zegar.',
] as const;

export const statusChromePl = {
  liveEyebrow: 'Aktualna kompilacja',
  statusPrefix: 'Status:',
  notesEyebrow: 'Po patchu',
  notesHeading: 'Notatki o przebudowie',
  rulesEyebrow: 'Zanim wejdziesz do kolejki',
  rulesHeading: 'Jak korzystać z tej strony',
  closeHeading: 'Weź nakładkę',
  closeCopy:
    'Jedna licencja na ESP, celowanie, radar i wallhack. Po patchu sprawdź tę stronę i graj tylko wtedy, gdy status jest zielony.',
  supportLabel: 'Uzyskaj wsparcie',
} as const;
