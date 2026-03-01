/** Map of skin suffixes to human-readable names. Reused across components. */
export const SKIN_DICTIONARY: Record<string, string> = {
  h: 'Oath',
  g: 'Retrofit',
  dark: 'Meta',
  alter: 'Meta',
  younv: 'Little',
  idol: 'Idol',
};

/** Resolve a skin key (e.g. "yukikaze_h") to a display label */
export function resolveSkinLabel(skin: string): string {
  const suffix = skin.split('_').pop() ?? '';

  if (SKIN_DICTIONARY[suffix]) return SKIN_DICTIONARY[suffix];

  if (skin.includes('_')) {
    const match = suffix.match(/\d+/);
    if (match) return `Skin ${match[0]}`;
    if (/[a-z]/i.test(suffix)) return 'Unknown';
  }

  return 'Default';
}

export const ITEMS_PER_PAGE = 98;

export const ASSETS_PATH = './assets/';

export const DEFAULT_ANIMATION = 'stand2';
