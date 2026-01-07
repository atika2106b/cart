import { useCallback } from 'react';

type MaybeUser = {
  full_name?: string;
  first_name?: string;
  last_name?: string;
} | string | undefined | null;

export function useInitials() {
  return useCallback((input?: MaybeUser): string => {
    if (!input) return '';

    let fullName = '';

    if (typeof input === 'string') {
      fullName = input;
    } else if (typeof input === 'object') {
      if (input.full_name) fullName = input.full_name;
      else {
        const f = input.first_name ?? '';
        const l = input.last_name ?? '';
        fullName = `${f} ${l}`.trim();
      }
    }

    if (!fullName) return '';

    const names = fullName.trim().split(/\s+/);

    if (names.length === 0) return '';
    if (names.length === 1) return names[0].charAt(0).toUpperCase();

    const firstInitial = names[0].charAt(0);
    const lastInitial = names[names.length - 1].charAt(0);

    return `${firstInitial}${lastInitial}`.toUpperCase();
  }, []);
}
