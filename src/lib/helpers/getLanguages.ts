import { m } from '$lib/paraglide/messages';
import type { Language } from '$lib/types';

export function getLanguages(): Language[] {
  return [
    { id: 'EN', label: m.english() },
    { id: 'DE', label: m.german() },
    { id: 'FR', label: m.french() },
    { id: 'ES', label: m.spanish() },
    { id: 'JA', label: m.japanese() }
  ];
}
