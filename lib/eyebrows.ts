const EYEBROW_TONES = ["blue", "amber", "mint", "sage", "lavender"] as const;

export function eyebrowToneClass(label: string) {
  const hash = Array.from(label).reduce((total, character) => total + character.charCodeAt(0), 0);
  return `marketing-eyebrow--${EYEBROW_TONES[hash % EYEBROW_TONES.length]}`;
}