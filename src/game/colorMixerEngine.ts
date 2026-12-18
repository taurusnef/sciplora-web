export type PigmentId = 'red' | 'yellow' | 'blue' | 'white';

export interface PigmentInfo {
  id: PigmentId;
  nameEn: string;
  nameId: string;
  hex: string;
  ringHex: string;
}

export interface ColorMixOutcome {
  id: string;
  nameEn: string;
  nameId: string;
  hex: string;
  factEn: string;
  factId: string;
}

export interface ColorChallenge {
  id: string;
  number: number;
  titleEn: string;
  titleId: string;
  targetOutcomeId: string;
  hintEn: string;
  hintId: string;
  emoji: string;
}

export const PIGMENTS: PigmentInfo[] = [
  { id: 'red', nameEn: 'Red', nameId: 'Merah', hex: '#EF4444', ringHex: '#FCA5A5' },
  { id: 'yellow', nameEn: 'Yellow', nameId: 'Kuning', hex: '#FACC15', ringHex: '#FEF08A' },
  { id: 'blue', nameEn: 'Blue', nameId: 'Biru', hex: '#3B82F6', ringHex: '#93C5FD' },
  { id: 'white', nameEn: 'White', nameId: 'Putih', hex: '#F8FAFC', ringHex: '#CBD5E1' },
];

export const COLOR_MIX_RECIPES: Record<string, ColorMixOutcome> = {
  // Pure colors (single pigment repeated or standalone)
  red: {
    id: 'red',
    nameEn: 'Strawberry Red',
    nameId: 'Merah Stroberi',
    hex: '#EF4444',
    factEn: 'Pure red pigment reflects bright red light waves right back to our eyes!',
    factId: 'Pigmen merah murni memantulkan gelombang cahaya merah terang langsung ke mata kita!',
  },
  yellow: {
    id: 'yellow',
    nameEn: 'Sunshine Yellow',
    nameId: 'Kuning Matahari',
    hex: '#FACC15',
    factEn: 'Yellow is one of the primary paint colors used to build glowing greens and oranges!',
    factId: 'Kuning adalah warna primer yang bisa dicampur untuk membuat hijau dan oranye cerah!',
  },
  blue: {
    id: 'blue',
    nameEn: 'Ocean Blue',
    nameId: 'Biru Laut',
    hex: '#3B82F6',
    factEn: 'Blue light waves scatter easily in the sky and create calm ocean tones!',
    factId: 'Gelombang cahaya biru tersebar luas di langit dan memberi warna biru sejuk di laut!',
  },
  white: {
    id: 'white',
    nameEn: 'Cloud White',
    nameId: 'Putih Awan',
    hex: '#F8FAFC',
    factEn: 'White reflects almost all colors of light equally and softens brighter pigments!',
    factId: 'Putih memantulkan hampir semua warna cahaya dan membuat warna cerah menjadi lembut!',
  },
  // Two-color mixes (sorted key)
  'blue+yellow': {
    id: 'green',
    nameEn: 'Leaf Green',
    nameId: 'Hijau Daun',
    hex: '#22C55E',
    factEn: 'Blue + Yellow absorbs red light so our eyes discover vibrant Leaf Green—just like Phoebe’s Episode 1!',
    factId: 'Biru + Kuning menyerap cahaya merah sehingga mata kita melihat Hijau Daun—seperti di Episode 1 Phoebe!',
  },
  'red+yellow': {
    id: 'orange',
    nameEn: 'Sunset Orange',
    nameId: 'Oranye Senja',
    hex: '#F97316',
    factEn: 'Red + Yellow blend warm long light wavelengths to create bright Sunset Orange!',
    factId: 'Merah + Kuning memadukan warna hangat hingga menghasilkan warna Oranye Senja yang cerah!',
  },
  'blue+red': {
    id: 'purple',
    nameEn: 'Grape Purple',
    nameId: 'Ungu Anggur',
    hex: '#A855F7',
    factEn: 'Red + Blue sit at opposite ends of the rainbow—together they form cozy Grape Purple!',
    factId: 'Merah + Biru berada di ujung pelangi yang berlawanan—saat dicampur menjadi Ungu Anggur!',
  },
  'red+white': {
    id: 'pink',
    nameEn: 'Cotton Candy Pink',
    nameId: 'Merah Muda Phoebe',
    hex: '#F472B6',
    factEn: 'Adding White to Red creates a gentle tint called Pink—just like Phoebe’s favorite dress!',
    factId: 'Menambahkan Putih ke Merah membuat warna lembut Merah Muda—seperti gaun favorit Phoebe!',
  },
  'blue+white': {
    id: 'sky-blue',
    nameEn: 'Sky Pastel Blue',
    nameId: 'Biru Langit Cerah',
    hex: '#38BDF8',
    factEn: 'White softens deep Ocean Blue into airy Sky Pastel Blue!',
    factId: 'Putih melembutkan Biru Laut yang pekat menjadi Biru Langit yang sejuk!',
  },
  'white+yellow': {
    id: 'cream',
    nameEn: 'Buttercup Cream',
    nameId: 'Kuning Mentega Lembut',
    hex: '#FEF08A',
    factEn: 'White and Yellow mix into a soft sunny pastel glow!',
    factId: 'Putih dan Kuning tercampur menjadi warna pastel kuning lembut yang hangat!',
  },
  // Three-color mixes
  'blue+red+yellow': {
    id: 'earth-brown',
    nameEn: 'Earth Explorer Brown',
    nameId: 'Cokelat Bumi',
    hex: '#92400E',
    factEn: 'Mixing all three primary paints—Red, Yellow, and Blue—absorbs most light to make warm Earth Brown!',
    factId: 'Mencampur tiga warna utama—Merah, Kuning, dan Biru—membuat warna hangat Cokelat Bumi!',
  },
  'blue+white+yellow': {
    id: 'mint-green',
    nameEn: 'Mint Leaf Green',
    nameId: 'Hijau Mint',
    hex: '#4ADE80',
    factEn: 'Blue + Yellow makes Green, and White brightens it into fresh Mint Green!',
    factId: 'Biru + Kuning menjadi Hijau, lalu Putih membuatnya cerah menjadi Hijau Mint!',
  },
  'red+white+yellow': {
    id: 'peach',
    nameEn: 'Sunny Peach',
    nameId: 'Persik Hangat',
    hex: '#FB923C',
    factEn: 'Red + Yellow makes Orange, and a drop of White turns it into soft Sunny Peach!',
    factId: 'Merah + Kuning menjadi Oranye, dan setetes Putih mengubahnya menjadi Persik Hangat!',
  },
  'blue+red+white': {
    id: 'lavender',
    nameEn: 'Lavender Starlight',
    nameId: 'Ungu Lavender',
    hex: '#C084FC',
    factEn: 'Red + Blue makes Purple, and White softens it into dreamy Lavender!',
    factId: 'Merah + Biru menjadi Ungu, dan Putih melembutkannya menjadi Ungu Lavender!',
  },
};

export const COLOR_CHALLENGES: ColorChallenge[] = [
  {
    id: 'leaf-green',
    number: 1,
    titleEn: 'Make Leaf Green',
    titleId: 'Buat Hijau Daun',
    targetOutcomeId: 'green',
    hintEn: 'Try mixing sunny Yellow with cool Blue!',
    hintId: 'Coba campur Kuning cerah dengan Biru sejuk!',
    emoji: '🌿',
  },
  {
    id: 'sunset-orange',
    number: 2,
    titleEn: 'Make Sunset Orange',
    titleId: 'Buat Oranye Senja',
    targetOutcomeId: 'orange',
    hintEn: 'Combine warm Red and sunny Yellow!',
    hintId: 'Gabungkan Merah hangat dan Kuning matahari!',
    emoji: '🍊',
  },
  {
    id: 'grape-purple',
    number: 3,
    titleEn: 'Make Grape Purple',
    titleId: 'Buat Ungu Anggur',
    targetOutcomeId: 'purple',
    hintEn: 'Mix Red and Blue together!',
    hintId: 'Campurkan warna Merah dan Biru!',
    emoji: '🍇',
  },
  {
    id: 'phoebe-pink',
    number: 4,
    titleEn: 'Make Phoebe Pink',
    titleId: 'Buat Merah Muda Phoebe',
    targetOutcomeId: 'pink',
    hintEn: 'Soften bright Red with a drop of White!',
    hintId: 'Lembutkan warna Merah dengan setetes Putih!',
    emoji: '🎀',
  },
  {
    id: 'mint-green',
    number: 5,
    titleEn: 'Make Mint Green',
    titleId: 'Buat Hijau Mint',
    targetOutcomeId: 'mint-green',
    hintEn: 'Mix Blue + Yellow, then brighten with White!',
    hintId: 'Campur Biru + Kuning, lalu cerahkan dengan Putih!',
    emoji: '🍃',
  },
  {
    id: 'earth-brown',
    number: 6,
    titleEn: 'Make Earth Brown',
    titleId: 'Buat Cokelat Bumi',
    targetOutcomeId: 'earth-brown',
    hintEn: 'Blend all 3 primary colors: Red, Yellow, and Blue!',
    hintId: 'Campur semua 3 warna primer: Merah, Kuning, dan Biru!',
    emoji: '🌍',
  },
];

export function evaluateColorMix(drops: PigmentId[]): ColorMixOutcome | null {
  if (drops.length === 0) return null;
  const uniqueSorted = Array.from(new Set(drops)).sort().join('+');
  return COLOR_MIX_RECIPES[uniqueSorted] ?? null;
}
