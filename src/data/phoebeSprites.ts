export type PhoebePose =
  | 'neutral'
  | 'welcome'
  | 'happy'
  | 'present'
  | 'aha'
  | 'gentle'
  | 'point';

export interface PhoebeSpriteAsset {
  /** Optimized 640x960 WebP with alpha transparency for hero/portrait UI. */
  src: string;
  /** Compact 320x480 WebP with alpha transparency for mobile, Canvas2D, and small cards. */
  srcSmall: string;
  /** Responsive srcset combining 320w and 640w optimized WebP assets. */
  srcSet: string;
  /** Secondary fallback URL pointing to compact 320x480 WebP asset. */
  fallbackSrc: string;
  width: number;
  height: number;
  label: string;
  labelId: string;
  alt: string;
  altId: string;
}

export const PHOEBE_SPRITES: Record<PhoebePose, PhoebeSpriteAsset> = {
  point: {
    src: '/assets/optimized/phoebe_point.webp',
    srcSmall: '/assets/optimized/phoebe_point_sm.webp',
    srcSet: '/assets/optimized/phoebe_point_sm.webp 320w, /assets/optimized/phoebe_point.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__18__db868336.png',
    width: 640,
    height: 960,
    label: 'Discover',
    labelId: 'Temukan',
    alt: 'Phoebe pointing excitedly toward a new science discovery',
    altId: 'Phoebe menunjuk antusias ke arah penemuan sains baru',
  },
  aha: {
    src: '/assets/optimized/phoebe_aha.webp',
    srcSmall: '/assets/optimized/phoebe_aha_sm.webp',
    srcSet: '/assets/optimized/phoebe_aha_sm.webp 320w, /assets/optimized/phoebe_aha.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__16__da58aec5.png',
    width: 640,
    height: 960,
    label: 'Science Idea',
    labelId: 'Ide Sains',
    alt: 'Phoebe raising a finger with a bright science idea',
    altId: 'Phoebe mengangkat jari dengan ide sains cemerlang',
  },
  welcome: {
    src: '/assets/optimized/phoebe_welcome.webp',
    srcSmall: '/assets/optimized/phoebe_welcome_sm.webp',
    srcSet: '/assets/optimized/phoebe_welcome_sm.webp 320w, /assets/optimized/phoebe_welcome.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__12__d1973308.png',
    width: 640,
    height: 960,
    label: 'Welcome',
    labelId: 'Halo',
    alt: 'Phoebe smiling with open hands welcoming young explorers',
    altId: 'Phoebe tersenyum lebar menyambut penjelajah cilik',
  },
  happy: {
    src: '/assets/optimized/phoebe_happy.webp',
    srcSmall: '/assets/optimized/phoebe_happy_sm.webp',
    srcSet: '/assets/optimized/phoebe_happy_sm.webp 320w, /assets/optimized/phoebe_happy.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__13__12f741da.png',
    width: 640,
    height: 960,
    label: 'Celebrate',
    labelId: 'Rayakan',
    alt: 'Phoebe smiling joyfully with closed eyes',
    altId: 'Phoebe tersenyum ceria merayakan penemuan baru',
  },
  present: {
    src: '/assets/optimized/phoebe_present.webp',
    srcSmall: '/assets/optimized/phoebe_present_sm.webp',
    srcSet: '/assets/optimized/phoebe_present_sm.webp 320w, /assets/optimized/phoebe_present.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__15__5363d154.png',
    width: 640,
    height: 960,
    label: 'Explain',
    labelId: 'Jelaskan',
    alt: 'Phoebe presenting a science concept',
    altId: 'Phoebe menjelaskan konsep sains dengan ramah',
  },
  gentle: {
    src: '/assets/optimized/phoebe_gentle.webp',
    srcSmall: '/assets/optimized/phoebe_gentle_sm.webp',
    srcSet: '/assets/optimized/phoebe_gentle_sm.webp 320w, /assets/optimized/phoebe_gentle.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__17__e4a88b8c.png',
    width: 640,
    height: 960,
    label: 'Curious',
    labelId: 'Penasaran',
    alt: 'Phoebe standing gently with hands clasped',
    altId: 'Phoebe berdiri lembut dengan tangan terkatup penasaran',
  },
  neutral: {
    src: '/assets/optimized/phoebe_neutral.webp',
    srcSmall: '/assets/optimized/phoebe_neutral_sm.webp',
    srcSet: '/assets/optimized/phoebe_neutral_sm.webp 320w, /assets/optimized/phoebe_neutral.webp 640w',
    fallbackSrc: '/assets/originals/Gemini_Generated_Image__11__4635c6ca.png',
    width: 640,
    height: 960,
    label: 'Ready',
    labelId: 'Siap',
    alt: 'Phoebe standing ready in her pink collared dress and purple backpack',
    altId: 'Phoebe siap bertualang dengan gaun merah muda dan ransel ungu',
  },
};
