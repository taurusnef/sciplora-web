export type TopicCategory =
  | 'All'
  | 'Space & Sky'
  | 'Nature & Animals'
  | 'Everyday Science'
  | 'Human Body';

export interface SciPloraEpisode {
  videoId: string;
  title: string;
  englishTitle: string;
  topic: Exclude<TopicCategory, 'All'>;
  scienceFact: string;
  scienceFactId: string;
  duration: string;
}

export interface SciPloraPlaylist {
  id: string;
  title: string;
  subtitle: string;
  subtitleId: string;
  episodeCount: number;
  featuredVideoId: string;
  videoIds: string[];
}

export interface SciPloraSocialLink {
  id: 'youtube' | 'instagram' | 'tiktok' | 'facebook';
  name: string;
  handle: string;
  url: string;
}

export const SCIPLORA_CHANNEL = {
  handle: '@SciPlora',
  name: 'SciPlora!',
  tagline: 'Play • Explore • Discover',
  youtubeUrl: 'https://www.youtube.com/@SciPlora',
  subscribeUrl: 'https://www.youtube.com/@SciPlora?sub_confirmation=1',
  instagramHandle: '@sci.plora',
  instagramUrl: 'https://www.instagram.com/sci.plora/',
  tiktokHandle: '@sciplora',
  tiktokUrl: 'https://www.tiktok.com/@sciplora',
  facebookHandle: 'SciPlora Page',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596518292975',
  hostName: 'Phoebe',
  ageRange: 'Ages 3–5',
  summary:
    'Little Adventures, Big Discoveries! Bite-sized science stories hosted by Phoebe that turn everyday childhood questions into joyful discoveries.',
};

export const SCIPLORA_SOCIAL_LINKS: SciPloraSocialLink[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@SciPlora',
    url: SCIPLORA_CHANNEL.youtubeUrl,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@sci.plora',
    url: SCIPLORA_CHANNEL.instagramUrl,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@sciplora',
    url: SCIPLORA_CHANNEL.tiktokUrl,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: SCIPLORA_CHANNEL.facebookHandle,
    url: SCIPLORA_CHANNEL.facebookUrl,
  },
];

export const SCIPLORA_EPISODES: SciPloraEpisode[] = [
  {
    videoId: '7HY22txAOaI',
    title: 'Kenapa Warna Bisa Dicampur? Biru + Kuning Jadi Warna Apa?',
    englishTitle: 'Why Can Colors Mix? Blue + Yellow Makes What?',
    topic: 'Everyday Science',
    scienceFact: 'Mixing primary pigments absorbs different light wavelengths so our eyes see brand-new colors like green.',
    scienceFactId: 'Mencampur pigmen warna dasar menyerap gelombang cahaya berbeda sehingga mata kita melihat warna baru seperti hijau.',
    duration: '0:58',
  },
  {
    videoId: 'I0DbgSHS4is',
    title: 'Bagaimana Pelangi Terbentuk? Ternyata Ini Rahasianya!',
    englishTitle: 'How Do Rainbows Form?',
    topic: 'Space & Sky',
    scienceFact: 'Sunlight bends and bounces inside millions of tiny raindrops, splitting white light into seven rainbow bands.',
    scienceFactId: 'Cahaya matahari membelok dan memantul di dalam jutaan tetes air hujan, memecah cahaya putih menjadi tujuh warna pelangi.',
    duration: '0:56',
  },
  {
    videoId: 'BPLIBtu95Ac',
    title: 'Kenapa Langit Berwarna Biru? Ternyata Ini Alasannya!',
    englishTitle: 'Why Is the Sky Blue?',
    topic: 'Space & Sky',
    scienceFact: 'Air molecules scatter short blue light waves from the sun in every direction across the sky.',
    scienceFactId: 'Molekul udara menyebarkan gelombang cahaya biru pendek dari matahari ke segala arah di langit.',
    duration: '0:54',
  },
  {
    videoId: 'oanyA_CmKZk',
    title: 'Bagaimana Hujan Turun dari Langit? Ternyata Begini Prosesnya!',
    englishTitle: 'How Does Rain Fall from the Sky?',
    topic: 'Space & Sky',
    scienceFact: 'Warm water vapor rises, cools into cloud droplets, and falls as rain once the droplets grow heavy.',
    scienceFactId: 'Uap air hangat naik ke langit, mendingin menjadi titik awan, lalu turun sebagai hujan saat tetesannya semakin berat.',
    duration: '0:59',
  },
  {
    videoId: 'S3TfPGEFk0c',
    title: 'Kenapa Bulan Seolah Mengikuti Kita? Ternyata Ini Alasannya!',
    englishTitle: 'Why Does the Moon Seem to Follow Us?',
    topic: 'Space & Sky',
    scienceFact: 'Because the moon is so far away, our walking angle barely changes relative to it, making it seem to travel with us.',
    scienceFactId: 'Karena jarak bulan sangat jauh dari Bumi, sudut pandang kita saat berjalan nyaris tidak berubah sehingga bulan tampak ikut bergerak.',
    duration: '0:52',
  },
  {
    videoId: 'k1AW11OH42g',
    title: 'Kenapa Ada Guntur dan Petir?',
    englishTitle: 'Why Are There Thunder and Lightning?',
    topic: 'Space & Sky',
    scienceFact: 'Storm clouds build electrical charges that spark as lightning, heating the air so fast it booms as thunder.',
    scienceFactId: 'Awan badai mengumpulkan muatan listrik yang memercik sebagai petir, memanaskan udara begitu cepat hingga berdentum jadi guntur.',
    duration: '0:55',
  },
  {
    videoId: 'W3T3lpmWf3o',
    title: 'Kenapa Bayanganku Selalu Ikut Aku?',
    englishTitle: 'Why Does My Shadow Always Follow Me?',
    topic: 'Space & Sky',
    scienceFact: 'Light travels in straight lines; when your body blocks sunlight, a shadow appears right behind you.',
    scienceFactId: 'Cahaya bergerak lurus; saat tubuhmu menghalangi sinar matahari, bayangan terbentuk tepat di belakangmu.',
    duration: '0:51',
  },
  {
    videoId: 'jFuHlF6Fy3U',
    title: 'Bagaimana Kupu-Kupu Terbentuk? Dari Ulat Jadi Kupu-Kupu!',
    englishTitle: 'How Do Butterflies Form? Caterpillar to Butterfly!',
    topic: 'Nature & Animals',
    scienceFact: 'Through metamorphosis inside a chrysalis, a caterpillar transforms completely into a winged butterfly.',
    scienceFactId: 'Melalui metamorfosis di dalam kepompong, ulat berubah total menjadi kupu-kupu bersayap indah.',
    duration: '0:58',
  },
  {
    videoId: 'oTJ3eW1C6OA',
    title: 'Bagaimana Tanaman Tumbuh? Rahasia di Balik Biji Kecil!',
    englishTitle: 'How Do Plants Grow from a Tiny Seed?',
    topic: 'Nature & Animals',
    scienceFact: 'Seeds drink water, wake up, send roots downward for minerals, and stretch leaves upward toward sunlight.',
    scienceFactId: 'Biji menyerap air, terbangun, menumbuhkan akar ke tanah untuk mencari mineral, dan mengarahkan daun ke sinar matahari.',
    duration: '0:57',
  },
  {
    videoId: 'uhxx7r9MLPE',
    title: 'Bagaimana Lebah Membuat Madu? Ternyata dari Bunga!',
    englishTitle: 'How Do Bees Make Honey?',
    topic: 'Nature & Animals',
    scienceFact: 'Honeybees sip flower nectar, mix it with special enzymes, and fan it with their wings inside honeycomb.',
    scienceFactId: 'Lebah madu menghisap nektar bunga, mencampurnya dengan enzim khusus, lalu mengipasinya di dalam sarang madu.',
    duration: '0:59',
  },
  {
    videoId: '9R07TP9UKik',
    title: 'Bagaimana Semut Menemukan Makanan? Jejak Aroma!',
    englishTitle: 'How Do Ants Find Food? Scent Trails!',
    topic: 'Nature & Animals',
    scienceFact: 'Scout ants leave invisible pheromone scent trails so the whole colony can march straight to food.',
    scienceFactId: 'Semut pengintai meninggalkan jejak aroma feromon tak terlihat agar seluruh koloni bisa berjalan lurus ke makanan.',
    duration: '0:53',
  },
  {
    videoId: '6hbhSYkWkfU',
    title: 'Kenapa Cicak Bisa Merayap di Dinding Tanpa Jatuh?',
    englishTitle: 'How Do Geckos Walk on Walls Without Falling?',
    topic: 'Nature & Animals',
    scienceFact: 'Gecko toes have millions of microscopic hair-like setae that cling gently to walls through molecular forces.',
    scienceFactId: 'Jari cicak memiliki jutaan rambut mikroskopis (setae) yang menempel erat di dinding lewat gaya tarik molekul.',
    duration: '0:55',
  },
  {
    videoId: 'EI3tNsTa3Mo',
    title: 'Kenapa Kucing Suka Menjilati Badannya?',
    englishTitle: 'Why Do Cats Lick Their Fur?',
    topic: 'Nature & Animals',
    scienceFact: 'A cat’s barbed tongue acts like a built-in comb that cleans fur, removes odors, and keeps them cool.',
    scienceFactId: 'Lidah kucing memiliki duri-duri halus seperti sisir alami yang membersihkan bulu, menghilangkan bau, dan menyejukkan tubuh.',
    duration: '0:50',
  },
  {
    videoId: 'virnwO5S14c',
    title: 'Kenapa Dinosaurus Sekarang Tidak Ada? 66 Juta Tahun Lalu!',
    englishTitle: 'Why Are Dinosaurs Gone Today?',
    topic: 'Nature & Animals',
    scienceFact: 'A giant asteroid impact 66 million years ago changed Earth’s climate rapidly, ending the age of non-bird dinosaurs.',
    scienceFactId: 'Tabrakan asteroid raksasa 66 juta tahun lalu mengubah iklim Bumi dengan cepat dan mengakhiri era dinosaurus purba.',
    duration: '0:59',
  },
  {
    videoId: 'b7hYPFOpwUM',
    title: 'Bagaimana Anak Ayam Keluar dari Telur?',
    englishTitle: 'How Does a Chick Hatch from an Egg?',
    topic: 'Nature & Animals',
    scienceFact: 'Chicks grow a tiny temporary egg tooth on their beak to tap open the shell from the inside.',
    scienceFactId: 'Anak ayam memiliki tonjolan kecil sementara di paruhnya untuk mengetuk cangkang telur hingga menetas dari dalam.',
    duration: '0:54',
  },
  {
    videoId: '1fHUnuWyG_c',
    title: 'Kenapa Ikan Bisa Bernapas di Dalam Air?',
    englishTitle: 'How Can Fish Breathe Underwater?',
    topic: 'Nature & Animals',
    scienceFact: 'Fish gills filter dissolved oxygen straight out of water flowing past thin, feathery gill filaments.',
    scienceFactId: 'Insang ikan menyaring oksigen terlarut langsung dari air yang mengalir melewati lembaran tipis insangnya.',
    duration: '0:52',
  },
  {
    videoId: '8ImaCZIs-0E',
    title: 'Kenapa Gelembung Bisa Terbentuk? Rahasia Gelembung Sabun!',
    englishTitle: 'How Do Soap Bubbles Form?',
    topic: 'Everyday Science',
    scienceFact: 'Soap molecules sandwich a thin water film and pull into a sphere—the shape that holds air with the least surface tension.',
    scienceFactId: 'Molekul sabun melapisi selaput air tipis lalu menariknya menjadi bulat—bentuk paling hemat energi untuk menahan udara.',
    duration: '0:57',
  },
  {
    videoId: 'xFGm4nsW_HQ',
    title: 'Bagaimana Lift Bisa Naik dan Turun? Ternyata Ada Rahasianya!',
    englishTitle: 'How Do Elevators Go Up and Down?',
    topic: 'Everyday Science',
    scienceFact: 'Strong steel cables, overhead pulleys, electric motors, and heavy counterweights lift elevator cabins smoothly.',
    scienceFactId: 'Kabel baja kuat, katrol atas, motor listrik, dan pemberat penyeimbang bekerja bersama mengangkat kabin lift dengan halus.',
    duration: '0:56',
  },
  {
    videoId: 'wqMfkkvBuRA',
    title: 'Kenapa Pesawat Bisa Terbang?',
    englishTitle: 'How Can Airplanes Fly?',
    topic: 'Everyday Science',
    scienceFact: 'Curved airplane wings push air downward as engines thrust forward, creating upward lift that keeps planes soaring.',
    scienceFactId: 'Sayap pesawat yang melengkung mendorong udara ke bawah saat mesin melaju ke depan sehingga menghasilkan gaya angkat.',
    duration: '0:55',
  },
  {
    videoId: 't4gmzEclnNA',
    title: 'Kenapa Es Batu Meleleh? Balapan Es Seru bareng Phoebe!',
    englishTitle: 'Why Does Ice Melt? Ice Race with Phoebe!',
    topic: 'Everyday Science',
    scienceFact: 'Adding warmth gives frozen water molecules enough energy to break free from their crystal grid and flow as liquid.',
    scienceFactId: 'Panas memberi energi bagi molekul es beku untuk lepas dari susunan kristalnya sehingga mencair dan mengalir.',
    duration: '0:54',
  },
  {
    videoId: 'rQzqkVporXg',
    title: 'Kenapa Sirene Ambulans Bunyi “Nguing-Nguing”?',
    englishTitle: 'Why Do Ambulance Sirens Change Pitch?',
    topic: 'Everyday Science',
    scienceFact: 'Moving sirens compress sound waves ahead and stretch them behind—known as the Doppler effect.',
    scienceFactId: 'Sirene yang bergerak merapatkan gelombang suara di depan dan merenggangkannya di belakang—disebut efek Doppler.',
    duration: '0:52',
  },
  {
    videoId: 'Kodr3rkHE1g',
    title: 'Kenapa Ada Benda yang Terapung dan Tenggelam?',
    englishTitle: 'Why Do Some Things Float and Others Sink?',
    topic: 'Everyday Science',
    scienceFact: 'Objects less dense than water float upward with buoyancy, while denser objects sink below.',
    scienceFactId: 'Benda yang massa jenisnya lebih ringan dari air akan terdorong mengapung, sedangkan yang lebih padat akan tenggelam.',
    duration: '0:58',
  },
  {
    videoId: '2KmIwJQar04',
    title: 'Bagaimana Gunung Bisa Meletus? Magma di Dalamnya!',
    englishTitle: 'How Do Volcanoes Erupt?',
    topic: 'Everyday Science',
    scienceFact: 'Hot melted rock called magma builds gas pressure deep underground until it pushes upward through Earth’s crust.',
    scienceFactId: 'Batuan cair panas bernama magma mengumpulkan tekanan gas jauh di bawah tanah hingga mendorong keluar menembus kerak Bumi.',
    duration: '0:56',
  },
  {
    videoId: 'hfvwMAXUg1k',
    title: 'Kenapa Jantung Kita Berdetak Terus?',
    englishTitle: 'Why Does Our Heart Keep Beating?',
    topic: 'Human Body',
    scienceFact: 'Your heart is a tireless muscle pump sending oxygen-rich blood to every finger and toe day and night.',
    scienceFactId: 'Jantung adalah pompa otot yang tak pernah lelah mengalirkan darah kaya oksigen ke seluruh tubuh siang dan malam.',
    duration: '0:55',
  },
  {
    videoId: '9cqqZeuiT88',
    title: 'Kenapa Kita Bersin? Kok Hidung Bunyi “HAAACHII!”?',
    englishTitle: 'Why Do We Sneeze?',
    topic: 'Human Body',
    scienceFact: 'A sneeze is your nose’s super-fast reflex blast to clear out dust, pollen, or ticklish germs.',
    scienceFactId: 'Bersin adalah refleks cepat hidung kita untuk mengeluarkan debu, serbuk sari, atau kuman yang menggelitik.',
    duration: '0:51',
  },
  {
    videoId: 'U-pl3fIDONA',
    title: 'Kenapa Perut Bunyi Kalau Lapar?',
    englishTitle: 'Why Does Our Tummy Rumble When Hungry?',
    topic: 'Human Body',
    scienceFact: 'Empty stomach muscles keep squeezing air and digestive juices along, making funny gurgling echoes.',
    scienceFactId: 'Otot perut yang kosong terus meremas udara dan cairan pencernaan sehingga terdengar bunyi keroncongan yang lucu.',
    duration: '0:53',
  },
  {
    videoId: 'R-OJPV7MVwE',
    title: 'Kenapa Gigi Bisa Berlubang? Bakteri di Mulut Kita!',
    englishTitle: 'Why Do Cavities Happen?',
    topic: 'Human Body',
    scienceFact: 'Sugar left on teeth feeds tiny bacteria that make acid—brushing washes them away to protect enamel!',
    scienceFactId: 'Gula yang menempel di gigi memberi makan bakteri penghasil asam—menyikat gigi membersihkannya agar email tetap kuat!',
    duration: '0:54',
  },
  {
    videoId: 'OGvLaTZeC20',
    title: 'Kenapa Kita Kentut? Kok Bisa Ada Gas di Perut?',
    englishTitle: 'Why Do We Fart? Gas in Our Tummy!',
    topic: 'Human Body',
    scienceFact: 'Swallowed air and friendly gut microbes breaking down fiber create harmless gas that needs a way out.',
    scienceFactId: 'Udara yang tertelan dan mikroba baik di usus yang mencerna serat menghasilkan gas alami yang perlu dikeluarkan tubuh.',
    duration: '0:50',
  },
];

export const SCIPLORA_PLAYLISTS: SciPloraPlaylist[] = [
  {
    id: 'PLdSTzQAnGqKw',
    title: 'SciPlora Season 1',
    subtitle: 'Complete introductory adventures with Phoebe across rainbows, sky, rain, and living wonders.',
    subtitleId: 'Petualangan perdana lengkap bersama Phoebe membahas pelangi, langit, hujan, dan keajaiban alam.',
    episodeCount: 10,
    featuredVideoId: 'I0DbgSHS4is',
    videoIds: [
      'I0DbgSHS4is',
      'BPLIBtu95Ac',
      'jFuHlF6Fy3U',
      'oanyA_CmKZk',
      'S3TfPGEFk0c',
      'oTJ3eW1C6OA',
      'hfvwMAXUg1k',
      'uhxx7r9MLPE',
      '1fHUnuWyG_c',
      '2KmIwJQar04',
    ],
  },
  {
    id: 'PLC9hUP00Ycc4',
    title: 'Little Science',
    subtitle: 'First science discoveries designed for curious preschoolers asking big "why" questions.',
    subtitleId: 'Penemuan sains pertama untuk anak prasekolah yang gemar bertanya "kenapa?".',
    episodeCount: 4,
    featuredVideoId: 'I0DbgSHS4is',
    videoIds: ['I0DbgSHS4is', 'BPLIBtu95Ac', 'oanyA_CmKZk', 'hfvwMAXUg1k'],
  },
  {
    id: 'PLA_rKrt-2h2Q',
    title: 'Nature Club',
    subtitle: 'Meet butterflies, growing seeds, and busy honeybees in our outdoor backyard science club.',
    subtitleId: 'Kenali kupu-kupu, biji tanaman yang tumbuh, dan lebah madu di klub sains alam.',
    episodeCount: 3,
    featuredVideoId: 'jFuHlF6Fy3U',
    videoIds: ['jFuHlF6Fy3U', 'oTJ3eW1C6OA', 'uhxx7r9MLPE'],
  },
  {
    id: 'PLTqCgQPdheS4',
    title: 'Wonder World',
    subtitle: 'Stargazing and magical sky phenomena made warm, simple, and wonder-filled.',
    subtitleId: 'Mengamati bintang dan fenomena langit ajaib secara hangat, sederhana, dan seru.',
    episodeCount: 1,
    featuredVideoId: 'S3TfPGEFk0c',
    videoIds: ['S3TfPGEFk0c'],
  },
];

export function filterEpisodes(
  episodes: SciPloraEpisode[],
  topic: TopicCategory,
  searchQuery: string
): SciPloraEpisode[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return episodes.filter((ep) => {
    const matchesTopic = topic === 'All' || ep.topic === topic;
    if (!matchesTopic) return false;
    if (!normalizedQuery) return true;
    return (
      ep.title.toLowerCase().includes(normalizedQuery) ||
      ep.englishTitle.toLowerCase().includes(normalizedQuery) ||
      ep.scienceFact.toLowerCase().includes(normalizedQuery) ||
      ep.scienceFactId.toLowerCase().includes(normalizedQuery) ||
      ep.topic.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function buildPlaylistEmbedUrl(playlistId: string): string {
  const cleanId = encodeURIComponent(playlistId.trim());
  return `https://www.youtube.com/embed/videoseries?list=${cleanId}&rel=0&modestbranding=1`;
}

export function buildVideoEmbedUrl(videoId: string): string {
  const cleanId = encodeURIComponent(videoId.trim());
  return `https://www.youtube.com/embed/${cleanId}?autoplay=1&rel=0&modestbranding=1`;
}

export function validateWebExportUrl(rawUrl: string): { valid: boolean; normalizedUrl: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, normalizedUrl: '', error: 'Please enter a web export path (such as ./game/index.html) or an https:// URL.' };
  }
  if (trimmed.startsWith('./') || trimmed.startsWith('/')) {
    return { valid: true, normalizedUrl: trimmed };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { valid: true, normalizedUrl: parsed.toString() };
    }
    return { valid: false, normalizedUrl: '', error: 'Only relative paths (/game/index.html) or http/https URLs are supported.' };
  } catch {
    return { valid: false, normalizedUrl: '', error: 'Enter a valid relative build path (e.g. /game/index.html) or https:// URL.' };
  }
}
