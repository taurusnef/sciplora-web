export interface WonderQuizChoice {
  emoji: string;
  labelEn: string;
  labelId: string;
}

export interface WonderQuizQuestion {
  videoId: string;
  questionEn: string;
  questionId: string;
  choices: [WonderQuizChoice, WonderQuizChoice, WonderQuizChoice];
  correctIndex: 0 | 1 | 2;
  celebrationEn: string;
  celebrationId: string;
}

export const WONDER_QUIZZES: Record<string, WonderQuizQuestion> = {
  '7HY22txAOaI': {
    videoId: '7HY22txAOaI',
    questionEn: 'What new color appears when we mix Blue and Yellow paint?',
    questionId: 'Warna baru apa yang muncul saat Biru dan Kuning dicampur?',
    choices: [
      { emoji: '💚', labelEn: 'Green', labelId: 'Hijau' },
      { emoji: '🩷', labelEn: 'Pink', labelId: 'Merah Muda' },
      { emoji: '🖤', labelEn: 'Black', labelId: 'Hitam' },
    ],
    correctIndex: 0,
    celebrationEn: 'Blue + Yellow makes bright Leaf Green!',
    celebrationId: 'Biru + Kuning menghasilkan warna Hijau Daun!',
  },
  I0DbgSHS4is: {
    videoId: 'I0DbgSHS4is',
    questionEn: 'What two things work together in the sky to make a rainbow?',
    questionId: 'Dua hal apa yang bekerja bersama di langit membentuk pelangi?',
    choices: [
      { emoji: '🌙', labelEn: 'Moon & Snow', labelId: 'Bulan & Salju' },
      { emoji: '☀️', labelEn: 'Sunlight & Raindrops', labelId: 'Sinar Matahari & Tetes Hujan' },
      { emoji: '💨', labelEn: 'Wind & Sand', labelId: 'Angin & Pasir' },
    ],
    correctIndex: 1,
    celebrationEn: 'Sunlight bends inside tiny raindrops to paint a rainbow!',
    celebrationId: 'Sinar matahari membelok di tetes hujan dan melukis pelangi!',
  },
  BPLIBtu95Ac: {
    videoId: 'BPLIBtu95Ac',
    questionEn: 'Which color of sunlight scatters the most in our daytime sky?',
    questionId: 'Warna cahaya matahari mana yang paling banyak menyebar di langit siang?',
    choices: [
      { emoji: '🔵', labelEn: 'Blue light', labelId: 'Cahaya biru' },
      { emoji: '🟤', labelEn: 'Brown light', labelId: 'Cahaya cokelat' },
      { emoji: '⚫', labelEn: 'Dark shadow', labelId: 'Bayangan gelap' },
    ],
    correctIndex: 0,
    celebrationEn: 'Air molecules scatter blue waves everywhere, turning the sky blue!',
    celebrationId: 'Molekul udara menyebarkan gelombang biru sehingga langit tampak biru!',
  },
  oanyA_CmKZk: {
    videoId: 'oanyA_CmKZk',
    questionEn: 'Why do cloud droplets finally fall down to Earth as rain?',
    questionId: 'Kenapa titik air di awan akhirnya turun ke Bumi sebagai hujan?',
    choices: [
      { emoji: '🎈', labelEn: 'They float like balloons', labelId: 'Mereka melayang seperti balon' },
      { emoji: '💧', labelEn: 'They get heavy together', labelId: 'Mereka berkumpul jadi berat' },
      { emoji: '🚀', labelEn: 'Rockets push them', labelId: 'Didorong roket' },
    ],
    correctIndex: 1,
    celebrationEn: 'When tiny droplets join and grow heavy, gravity pulls them down as rain!',
    celebrationId: 'Saat titik air bergabung dan makin berat, mereka turun jadi hujan!',
  },
  S3TfPGEFk0c: {
    videoId: 'S3TfPGEFk0c',
    questionEn: 'Why does the Moon seem to walk right beside our car or feet?',
    questionId: 'Kenapa Bulan terlihat seperti ikut berjalan di samping kita?',
    choices: [
      { emoji: '🌌', labelEn: 'It is super far away', labelId: 'Jaraknya sangat jauh' },
      { emoji: '🦵', labelEn: 'It has tiny legs', labelId: 'Bulan punya kaki kecil' },
      { emoji: '🧲', labelEn: 'It sticks to our shoes', labelId: 'Menempel di sepatu kita' },
    ],
    correctIndex: 0,
    celebrationEn: 'Because the Moon is super far away, its angle barely changes as we move!',
    celebrationId: 'Karena Bulan sangat jauh, sudut pandangnya hampir tidak berubah saat kita jalan!',
  },
  k1AW11OH42g: {
    videoId: 'k1AW11OH42g',
    questionEn: 'Which one happens first in the sky—the bright flash or the booming sound?',
    questionId: 'Mana yang terlihat lebih dulu di langit—kilat cahaya atau bunyi guntur?',
    choices: [
      { emoji: '⚡', labelEn: 'Lightning flash', labelId: 'Kilat petir' },
      { emoji: '🥁', labelEn: 'Thunder boom', labelId: 'Bunyi guntur' },
      { emoji: '❄️', labelEn: 'Snowflake fall', labelId: 'Salju turun' },
    ],
    correctIndex: 0,
    celebrationEn: 'Light travels much faster than sound, so we see lightning before thunder!',
    celebrationId: 'Cahaya bergerak jauh lebih cepat daripada suara, jadi kilat terlihat duluan!',
  },
  W3T3lpmWf3o: {
    videoId: 'W3T3lpmWf3o',
    questionEn: 'What do you need to make a shadow follow you outside?',
    questionId: 'Apa yang dibutuhkan agar bayangan terbentuk mengikuti kamu?',
    choices: [
      { emoji: '☀️', labelEn: 'Light blocked by you', labelId: 'Cahaya yang terhalang tubuhmu' },
      { emoji: '🖍️', labelEn: 'Black crayons', labelId: 'Krayon hitam' },
      { emoji: '🧊', labelEn: 'Ice cubes', labelId: 'Es batu' },
    ],
    correctIndex: 0,
    celebrationEn: 'Your body blocks straight sunbeams, creating a dark shadow right behind you!',
    celebrationId: 'Tubuhmu menghalangi cahaya lurus sehingga terbentuk bayangan di belakangmu!',
  },
  jFuHlF6Fy3U: {
    videoId: 'jFuHlF6Fy3U',
    questionEn: 'Where does a caterpillar sleep while transforming into a butterfly?',
    questionId: 'Di mana ulat beristirahat saat berubah menjadi kupu-kupu?',
    choices: [
      { emoji: '🐚', labelEn: 'Inside a sea shell', labelId: 'Di dalam kerang laut' },
      { emoji: '🐛', labelEn: 'Inside a chrysalis cocoon', labelId: 'Di dalam kepompong' },
      { emoji: '🕳️', labelEn: 'Under a pillow', labelId: 'Di bawah bantal' },
    ],
    correctIndex: 1,
    celebrationEn: 'Inside a safe chrysalis, metamorphosis turns a caterpillar into a butterfly!',
    celebrationId: 'Di dalam kepompong, metamorfosis mengubah ulat menjadi kupu-kupu bersayap!',
  },
  oTJ3eW1C6OA: {
    videoId: 'oTJ3eW1C6OA',
    questionEn: 'What does a sleepy seed need first to wake up and sprout?',
    questionId: 'Apa yang dibutuhkan biji kecil pertama kali untuk bangun dan bertunas?',
    choices: [
      { emoji: '💧', labelEn: 'Water & sunlight', labelId: 'Air & sinar matahari' },
      { emoji: '🎸', labelEn: 'Loud music', labelId: 'Musik keras' },
      { emoji: '🧊', labelEn: 'Freezing ice', labelId: 'Es beku' },
    ],
    correctIndex: 0,
    celebrationEn: 'Water softens the seed coat so roots grow down and green leaves reach the sun!',
    celebrationId: 'Air melunakkan kulit biji sehingga akar tumbuh ke bawah dan daun menuju cahaya!',
  },
  uhxx7r9MLPE: {
    videoId: 'uhxx7r9MLPE',
    questionEn: 'Where do honeybees sip sweet nectar to make honey?',
    questionId: 'Dari mana lebah madu menghisap nektar manis untuk membuat madu?',
    choices: [
      { emoji: '🌸', labelEn: 'Colorful flowers', labelId: 'Bunga-bunga mekar' },
      { emoji: '🪨', labelEn: 'River rocks', labelId: 'Batu sungai' },
      { emoji: '☁️', labelEn: 'Rain clouds', labelId: 'Awan hujan' },
    ],
    correctIndex: 0,
    celebrationEn: 'Bees carry flower nectar back to their hive and fan it into golden honey!',
    celebrationId: 'Lebah membawa nektar bunga ke sarang lalu mengipasinya menjadi madu emas!',
  },
  '9R07TP9UKik': {
    videoId: '9R07TP9UKik',
    questionEn: 'How do tiny ants lead their whole team straight to yummy crumbs?',
    questionId: 'Bagaimana semut kecil memandu teman-temannya menuju remah makanan?',
    choices: [
      { emoji: '👃', labelEn: 'Invisible scent trails', labelId: 'Jejak aroma rahasia' },
      { emoji: '📱', labelEn: 'Tiny phones', labelId: 'Telepon mungil' },
      { emoji: '🗺️', labelEn: 'Paper maps', labelId: 'Peta kertas' },
    ],
    correctIndex: 0,
    celebrationEn: 'Scout ants leave scent trails on the ground for their colony to follow!',
    celebrationId: 'Semut pengintai meninggalkan jejak aroma agar koloni berjalan di jalur yang sama!',
  },
  '6hbhSYkWkfU': {
    videoId: '6hbhSYkWkfU',
    questionEn: 'What helps a gecko stick to smooth walls without falling?',
    questionId: 'Apa yang membantu cicak menempel di dinding tanpa terjatuh?',
    choices: [
      { emoji: '🍯', labelEn: 'Sticky honey', labelId: 'Madu lengket' },
      { emoji: '🦎', labelEn: 'Millions of tiny toe hairs', labelId: 'Jutaan rambut halus di kaki' },
      { emoji: '🩹', labelEn: 'Tape bandages', labelId: 'Plester perekat' },
    ],
    correctIndex: 1,
    celebrationEn: 'Microscopic hair-like fibers on gecko toes grip walls gently without glue!',
    celebrationId: 'Rambut mikroskopis di jari kaki cicak mencengkeram dinding tanpa perlu lem!',
  },
  EI3tNsTa3Mo: {
    videoId: 'EI3tNsTa3Mo',
    questionEn: 'Why is a cat’s tongue bumpy like a little hairbrush?',
    questionId: 'Kenapa lidah kucing terasa kasar seperti sisir kecil?',
    choices: [
      { emoji: '🐱', labelEn: 'To comb & clean its fur', labelId: 'Untuk menyisir & bersihkan bulu' },
      { emoji: '🎨', labelEn: 'To paint pictures', labelId: 'Untuk melukis gambar' },
      { emoji: '🥁', labelEn: 'To play drums', labelId: 'Untuk menabuh drum' },
    ],
    correctIndex: 0,
    celebrationEn: 'Tiny hooks on a cat’s tongue work like a built-in comb for grooming!',
    celebrationId: 'Duri halus di lidah kucing bekerja seperti sisir alami untuk merapikan bulunya!',
  },
  virnwO5S14c: {
    videoId: 'virnwO5S14c',
    questionEn: 'What huge space event changed Earth 66 million years ago?',
    questionId: 'Peristiwa luar angkasa besar apa yang mengubah Bumi 66 juta tahun lalu?',
    choices: [
      { emoji: '☄️', labelEn: 'A giant asteroid hit Earth', labelId: 'Asteroid raksasa menabrak Bumi' },
      { emoji: '🌈', labelEn: 'A double rainbow', labelId: 'Pelangi ganda' },
      { emoji: '🎉', labelEn: 'A birthday party', labelId: 'Pesta ulang tahun' },
    ],
    correctIndex: 0,
    celebrationEn: 'A huge asteroid changed Earth’s climate rapidly, ending the age of giant dinosaurs!',
    celebrationId: 'Asteroid raksasa mengubah iklim Bumi dengan cepat dan mengakhiri era dinosaurus besar!',
  },
  b7hYPFOpwUM: {
    videoId: 'b7hYPFOpwUM',
    questionEn: 'What tiny tool on a baby chick’s beak helps it tap open the egg?',
    questionId: 'Alat kecil apa di paruh anak ayam yang membantunya memecahkan telur?',
    choices: [
      { emoji: '🐣', labelEn: 'A tiny egg tooth bump', labelId: 'Tonjolan kecil di ujung paruh' },
      { emoji: '🔨', labelEn: 'A metal hammer', labelId: 'Palu besi' },
      { emoji: '🗝️', labelEn: 'A golden key', labelId: 'Kunci emas' },
    ],
    correctIndex: 0,
    celebrationEn: 'Chicks use a special tiny bump on their beak to crack the shell from inside!',
    celebrationId: 'Anak ayam memakai tonjolan khusus di paruhnya untuk mengetuk cangkang dari dalam!',
  },
  '1fHUnuWyG_c': {
    videoId: '1fHUnuWyG_c',
    questionEn: 'How do fish breathe oxygen while swimming underwater?',
    questionId: 'Bagaimana ikan menghirup oksigen saat berenang di dalam air?',
    choices: [
      { emoji: '🤿', labelEn: 'Tiny scuba tanks', labelId: 'Tabung selam mungil' },
      { emoji: '🐟', labelEn: 'Feathery gills filter water', labelId: 'Insang menyaring air' },
      { emoji: '🌿', labelEn: 'Through their tail fin', labelId: 'Lewat sirip ekornya' },
    ],
    correctIndex: 1,
    celebrationEn: 'Fish gills gently scoop dissolved oxygen straight from flowing water!',
    celebrationId: 'Insang ikan menyaring oksigen terlarut langsung dari air yang mengalir!',
  },
  '8ImaCZIs-0E': {
    videoId: '8ImaCZIs-0E',
    questionEn: 'What three-dimensional shape does a floating soap bubble love to form?',
    questionId: 'Bentuk apa yang selalu terbentuk pada gelembung sabun yang melayang?',
    choices: [
      { emoji: '🫧', labelEn: 'A round sphere', labelId: 'Bola bulat sempurna' },
      { emoji: '📦', labelEn: 'A sharp cube', labelId: 'Kubus bersudut tajam' },
      { emoji: '🔺', labelEn: 'A pointy pyramid', labelId: 'Piramida runcing' },
    ],
    correctIndex: 0,
    celebrationEn: 'Surface tension pulls soap film tight into a smooth round sphere!',
    celebrationId: 'Tegangan permukaan menarik lapisan sabun menjadi bentuk bola bulat yang hemat energi!',
  },
  xFGm4nsW_HQ: {
    videoId: 'xFGm4nsW_HQ',
    questionEn: 'What helps an elevator lift people smoothly up tall buildings?',
    questionId: 'Apa yang membantu lift mengangkat orang dengan halus ke lantai atas?',
    choices: [
      { emoji: '⚙️', labelEn: 'Strong cables & counterweights', labelId: 'Kabel baja & pemberat penyeimbang' },
      { emoji: '🦘', labelEn: 'Giant kangaroos', labelId: 'Kanguru raksasa' },
      { emoji: '🌬️', labelEn: 'Blowing fans', labelId: 'Kipas angin' },
    ],
    correctIndex: 0,
    celebrationEn: 'Pulleys, electric motors, and heavy counterweights balance every ride!',
    celebrationId: 'Katrol, motor listrik, dan pemberat penyeimbang membuat lift bergerak mulus!',
  },
  wqMfkkvBuRA: {
    videoId: 'wqMfkkvBuRA',
    questionEn: 'Which airplane part pushes air to lift the plane high in the sky?',
    questionId: 'Bagian pesawat mana yang mendorong udara untuk menghasilkan daya angkat?',
    choices: [
      { emoji: '✈️', labelEn: 'Curved wings', labelId: 'Sayap yang melengkung' },
      { emoji: '🪑', labelEn: 'Passenger seats', labelId: 'Kursi penumpang' },
      { emoji: '🛞', labelEn: 'Rubber wheels', labelId: 'Roda karet' },
    ],
    correctIndex: 0,
    celebrationEn: 'As engines push forward, curved wings create upward lift so planes soar!',
    celebrationId: 'Saat mesin melaju ke depan, sayap melengkung menciptakan daya angkat ke udara!',
  },
  t4gmzEclnNA: {
    videoId: 't4gmzEclnNA',
    questionEn: 'What makes a frozen ice cube melt into a puddle of water?',
    questionId: 'Apa yang membuat es batu keras mencair menjadi genangan air?',
    choices: [
      { emoji: '🔥', labelEn: 'Warmth and heat energy', labelId: 'Panas & energi hangat' },
      { emoji: '🌙', labelEn: 'Moonlight', labelId: 'Sinar bulan' },
      { emoji: '🤫', labelEn: 'Quiet whispers', labelId: 'Bisikan pelan' },
    ],
    correctIndex: 0,
    celebrationEn: 'Warmth speeds up frozen water molecules until they break free and flow!',
    celebrationId: 'Suhu hangat memberi energi pada molekul es untuk terlepas dan mengalir cair!',
  },
  rQzqkVporXg: {
    videoId: 'rQzqkVporXg',
    questionEn: 'Why does an ambulance siren sound higher coming toward you?',
    questionId: 'Kenapa suara sirene ambulans terdengar lebih nyaring saat mendekat?',
    choices: [
      { emoji: '🚑', labelEn: 'Sound waves squish closer', labelId: 'Gelombang suara merapat' },
      { emoji: '🔊', labelEn: 'Someone turns the knob', labelId: 'Sopir memutar tombol volume' },
      { emoji: '🐦', labelEn: 'Birds sing along', labelId: 'Burung ikut bernyanyi' },
    ],
    correctIndex: 0,
    celebrationEn: 'A moving ambulance squeezes sound waves together in front of it—the Doppler effect!',
    celebrationId: 'Mobil yang bergerak merapatkan gelombang suara di depannya—inilah efek Doppler!',
  },
  Kodr3rkHE1g: {
    videoId: 'Kodr3rkHE1g',
    questionEn: 'Which object floats easily on top of a tub of water?',
    questionId: 'Benda mana yang mudah mengapung di atas bak air?',
    choices: [
      { emoji: '🦆', labelEn: 'A light rubber duck', labelId: 'Bebek karet berisi udara' },
      { emoji: '🪨', labelEn: 'A heavy stone', labelId: 'Batu kali yang berat' },
      { emoji: '🔑', labelEn: 'An iron padlock', labelId: 'Gembok besi padat' },
    ],
    correctIndex: 0,
    celebrationEn: 'Air inside a rubber duck makes it less dense than water, so buoyancy lifts it!',
    celebrationId: 'Udara di dalam bebek karet membuatnya lebih ringan dari air sehingga terdorong mengapung!',
  },
  '2KmIwJQar04': {
    videoId: '2KmIwJQar04',
    questionEn: 'What super-hot melted rock waits deep underground inside a volcano?',
    questionId: 'Batuan cair super panas apa yang berkumpul di dalam gunung berapi?',
    choices: [
      { emoji: '🌋', labelEn: 'Glowing magma', labelId: 'Magma panas membara' },
      { emoji: '🍦', labelEn: 'Vanilla ice cream', labelId: 'Es krim vanila' },
      { emoji: '🫧', labelEn: 'Soap suds', labelId: 'Busa sabun' },
    ],
    correctIndex: 0,
    celebrationEn: 'Gas pressure pushes hot magma upward from deep inside Earth during an eruption!',
    celebrationId: 'Tekanan gas mendorong magma panas dari dalam perut Bumi saat gunung meletus!',
  },
  hfvwMAXUg1k: {
    videoId: 'hfvwMAXUg1k',
    questionEn: 'What important job does your beating heart do day and night?',
    questionId: 'Tugas penting apa yang dilakukan jantungmu setiap detik siang dan malam?',
    choices: [
      { emoji: '❤️', labelEn: 'Pumps blood around your body', labelId: 'Memompa darah ke seluruh tubuh' },
      { emoji: '🍎', labelEn: 'Chews crunchy apples', labelId: 'Mengunyah buah apel' },
      { emoji: '👟', labelEn: 'Ties shoelaces', labelId: 'Mengikat tali sepatu' },
    ],
    correctIndex: 0,
    celebrationEn: 'Lub-dub! Your heart muscle sends fresh oxygen blood to every finger and toe!',
    celebrationId: 'Deg-deg! Otot jantung mengirim darah kaya oksigen ke ujung jari tangan dan kaki!',
  },
  '9cqqZeuiT88': {
    videoId: '9cqqZeuiT88',
    questionEn: 'Why does your nose make a fast "ACHOO!" sneeze?',
    questionId: 'Kenapa hidung kita tiba-tiba bersin kencang "HAACHII!"?',
    choices: [
      { emoji: '🤧', labelEn: 'To blast out ticklish dust', labelId: 'Mengeluarkan debu penggelitik' },
      { emoji: '🎺', labelEn: 'To play a trumpet song', labelId: 'Berlatih meniup terompet' },
      { emoji: '🎈', labelEn: 'To inflate balloons', labelId: 'Meniup balon pesta' },
    ],
    correctIndex: 0,
    celebrationEn: 'A sneeze is your nose’s superpower wind blast clearing dust and germs away!',
    celebrationId: 'Bersin adalah hembusan refleks super cepat hidung untuk mengusir debu dan kuman!',
  },
  'U-pl3fIDONA': {
    videoId: 'U-pl3fIDONA',
    questionEn: 'What is making that funny gurgling rumble when your tummy feels hungry?',
    questionId: 'Apa yang membuat suara keroncongan lucu saat perut kita lapar?',
    choices: [
      { emoji: '🫧', labelEn: 'Stomach muscles squeezing air', labelId: 'Otot perut meremas udara & cairan' },
      { emoji: '🐸', labelEn: 'A tiny green frog', labelId: 'Katak hijau kecil' },
      { emoji: '🚗', labelEn: 'Toy race cars', labelId: 'Mobil balap mainan' },
    ],
    correctIndex: 0,
    celebrationEn: 'When your tummy is empty, muscle waves push air and liquid around, making echoes!',
    celebrationId: 'Saat perut kosong, gerakan otot mendorong udara dan cairan hingga bergema!',
  },
  'R-OJPV7MVwE': {
    videoId: 'R-OJPV7MVwE',
    questionEn: 'What keeps tooth bacteria away after eating sweet snacks?',
    questionId: 'Apa cara terbaik menjaga gigi tetap kuat setelah makan makanan manis?',
    choices: [
      { emoji: '🪥', labelEn: 'Brushing teeth with paste', labelId: 'Menyikat gigi dengan pasta' },
      { emoji: '🍭', labelEn: 'Eating extra lollipops', labelId: 'Makan permen lagi' },
      { emoji: '🙈', labelEn: 'Hiding under a blanket', labelId: 'Bersembunyi di balik selimut' },
    ],
    correctIndex: 0,
    celebrationEn: 'Brushing washes away sugar and acid-making germs so tooth enamel stays sparkling!',
    celebrationId: 'Menyikat gigi membersihkan gula dan bakteri agar lapisan gigi tetap sehat berkilau!',
  },
  OGvLaTZeC20: {
    videoId: 'OGvLaTZeC20',
    questionEn: 'Where does tummy gas come from when friendly microbes digest fiber?',
    questionId: 'Dari mana datangnya gas di perut saat kuman baik mencerna makanan berserat?',
    choices: [
      { emoji: '🥦', labelEn: 'Digested food & swallowed air', labelId: 'Makanan dicerna & udara tertelan' },
      { emoji: '🚲', labelEn: 'Bicycle tire pumps', labelId: 'Pompa ban sepeda' },
      { emoji: '⚡', labelEn: 'Thunderclouds', labelId: 'Awan petir' },
    ],
    correctIndex: 0,
    celebrationEn: 'Healthy digestion and swallowed air make natural bubbles that body lets out!',
    celebrationId: 'Pencernaan sehat dan udara yang tertelan membuat gelembung gas alami di perut!',
  },
};

export function getWonderQuizForEpisode(videoId: string): WonderQuizQuestion | null {
  return WONDER_QUIZZES[videoId] ?? null;
}

export function evaluateWonderQuizAnswer(
  quiz: WonderQuizQuestion,
  choiceIndex: number
): boolean {
  return choiceIndex === quiz.correctIndex;
}
