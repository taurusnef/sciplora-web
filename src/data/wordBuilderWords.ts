export interface WordBuilderWord {
  id: string;
  word: string;
  syllables: [string, string];
  learningLevel: number;
  illustration: string;
  illustrationAltId: string;
  pronunciation: string;
}

export const WORD_BUILDER_VOWELS = ['A', 'I', 'U', 'E', 'O'] as const;

export const WORD_BUILDER_CONSONANTS = ['B', 'L', 'M', 'S', 'T', 'K', 'G', 'D', 'R', 'P'] as const;
export const WORD_BUILDER_LEVEL_2_CONSONANTS = ['B', 'L', 'M'] as const;
export const WORD_BUILDER_LEVEL_2_SYLLABLES = WORD_BUILDER_LEVEL_2_CONSONANTS.flatMap((consonant) =>
  WORD_BUILDER_VOWELS.map((vowel) => `${consonant}${vowel}`)
);

export const WORD_BUILDER_WORDS: WordBuilderWord[] = [
  { id: 'bola', word: 'BOLA', syllables: ['BO', 'LA'], learningLevel: 3, illustration: '⚽', illustrationAltId: 'Bola sepak berwarna-warni', pronunciation: 'bo-la, bola' },
  { id: 'buku', word: 'BUKU', syllables: ['BU', 'KU'], learningLevel: 3, illustration: '📚', illustrationAltId: 'Buku cerita terbuka', pronunciation: 'bu-ku, buku' },
  { id: 'mata', word: 'MATA', syllables: ['MA', 'TA'], learningLevel: 3, illustration: '👀', illustrationAltId: 'Sepasang mata yang melihat', pronunciation: 'ma-ta, mata' },
  { id: 'sapi', word: 'SAPI', syllables: ['SA', 'PI'], learningLevel: 3, illustration: '🐄', illustrationAltId: 'Sapi di padang rumput', pronunciation: 'sa-pi, sapi' },
  { id: 'topi', word: 'TOPI', syllables: ['TO', 'PI'], learningLevel: 3, illustration: '👒', illustrationAltId: 'Topi lebar berwarna cerah', pronunciation: 'to-pi, topi' },
  { id: 'kaki', word: 'KAKI', syllables: ['KA', 'KI'], learningLevel: 3, illustration: '🦶', illustrationAltId: 'Telapak kaki kecil', pronunciation: 'ka-ki, kaki' },
  { id: 'gigi', word: 'GIGI', syllables: ['GI', 'GI'], learningLevel: 3, illustration: '🦷', illustrationAltId: 'Gigi putih yang tersenyum', pronunciation: 'gi-gi, gigi' },
  { id: 'kuda', word: 'KUDA', syllables: ['KU', 'DA'], learningLevel: 3, illustration: '🐴', illustrationAltId: 'Kuda cokelat', pronunciation: 'ku-da, kuda' },
  { id: 'roti', word: 'ROTI', syllables: ['RO', 'TI'], learningLevel: 3, illustration: '🍞', illustrationAltId: 'Roti tawar yang baru dipanggang', pronunciation: 'ro-ti, roti' },
  { id: 'pipi', word: 'PIPI', syllables: ['PI', 'PI'], learningLevel: 3, illustration: '😊', illustrationAltId: 'Wajah ceria dengan pipi merah muda', pronunciation: 'pi-pi, pipi' },
  { id: 'susu', word: 'SUSU', syllables: ['SU', 'SU'], learningLevel: 3, illustration: '🥛', illustrationAltId: 'Segelas susu', pronunciation: 'su-su, susu' },
  { id: 'dasi', word: 'DASI', syllables: ['DA', 'SI'], learningLevel: 3, illustration: '👔', illustrationAltId: 'Dasi merah bergaris', pronunciation: 'da-si, dasi' },
];

export const WORD_BUILDER_SYLLABLES = Array.from(
  new Set(WORD_BUILDER_WORDS.flatMap((item) => item.syllables))
);

export function getWordBuilderWordChoices(target: WordBuilderWord, roundIndex: number): WordBuilderWord[] {
  const distractors = WORD_BUILDER_WORDS.filter((item) => item.id !== target.id);
  const first = distractors[roundIndex % distractors.length];
  const second = distractors[(roundIndex + 5) % distractors.length];
  const choices = [target, first, second];
  const targetPosition = roundIndex % choices.length;
  return choices.map((_, index) => choices[(index + targetPosition) % choices.length]);
}

export function getWordBuilderSyllableChoices(
  target: WordBuilderWord,
  roundIndex: number,
  distractorCount: number
): string[] {
  const distractors = WORD_BUILDER_SYLLABLES.filter(
    (syllable) => !target.syllables.includes(syllable)
  );
  const selected = Array.from({ length: distractorCount }, (_, index) =>
    distractors[(roundIndex + index * 3) % distractors.length]
  );
  const uniqueChoices = Array.from(new Set([...target.syllables, ...selected]));
  const correctPosition = roundIndex % uniqueChoices.length;
  const targetSyllables = new Set(target.syllables);
  const orderedTarget = uniqueChoices.filter((syllable) => targetSyllables.has(syllable));
  const orderedDistractors = uniqueChoices.filter((syllable) => !targetSyllables.has(syllable));
  const choices = [...orderedDistractors, ...orderedTarget];
  const rotated = [...choices.slice(correctPosition), ...choices.slice(0, correctPosition)];
  return rotated;
}
