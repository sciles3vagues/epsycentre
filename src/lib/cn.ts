import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

import type { ClassValue } from 'clsx';

/**
 * Custom `--text-*` tokens must be declared as font sizes, otherwise tailwind-merge treats `text-18` as a colour
 * and drops it next to `text-noir`. Keep in sync with global.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: ['12', '14', '16', '18', '20', '24', '34', '36', '48'],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
