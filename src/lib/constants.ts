// Quiz questions data
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Apa nama kota Madinah sebelum kedatangan Islam?",
    options: ["Makkah", "Yatsrib", "Thaif", "Habasyah"],
    correctIndex: 1,
    explanation:
      "Sebelum Islam, Madinah dikenal dengan nama Yatsrib. Nama Madinah baru digunakan setelah Rasulullah Saw hijrah ke kota tersebut.",
  },
  {
    id: 2,
    question:
      "Dua suku Arab utama yang sering berkonflik di Yatsrib adalah...",
    options: [
      "Quraisy dan Kinanah",
      "Aus dan Khazraj",
      "Bani Hasyim dan Bani Umayyah",
      "Adnan dan Qahthan",
    ],
    correctIndex: 1,
    explanation:
      "Suku Aus dan Khazraj adalah dua suku Arab utama di Yatsrib yang sering terlibat konflik berkepanjangan, termasuk dalam Perang Bu'ats.",
  },
  {
    id: 3,
    question: "Perang terakhir antara Aus dan Khazraj sebelum Islam disebut...",
    options: [
      "Perang Fijar",
      "Perang Bu'ats",
      "Perang Dahis",
      "Perang Basus",
    ],
    correctIndex: 1,
    explanation:
      "Perang Bu'ats adalah perang terakhir antara Aus dan Khazraj sebelum Islam datang. Perang ini menunjukkan betapa parahnya perpecahan di Yatsrib.",
  },
  {
    id: 4,
    question:
      "Komoditas pertanian utama yang terkenal dari Yatsrib adalah...",
    options: [
      "Gandum dan jagung",
      "Kurma dan anggur",
      "Zaitun dan tin",
      "Kapas dan sutra",
    ],
    correctIndex: 1,
    explanation:
      "Yatsrib terkenal sebagai kota oasis yang subur, dengan komoditas utama berupa kurma dan anggur yang menjadi sumber penghidupan masyarakat.",
  },
  {
    id: 5,
    question: "Praktik ekonomi yang umum dilakukan kaum Yahudi di Yatsrib adalah...",
    options: [
      "Pertanian dan peternakan",
      "Perdagangan dan riba",
      "Perikanan dan pelayaran",
      "Pertambangan dan kerajinan",
    ],
    correctIndex: 1,
    explanation:
      "Kaum Yahudi di Yatsrib dikenal menguasai sektor perdagangan dan menerapkan sistem riba (bunga) dalam transaksi ekonomi mereka.",
  },
  {
    id: 6,
    question: "Siapakah tokoh munafik yang terkenal di Madinah?",
    options: [
      "Abu Jahal",
      "Abdullah bin Ubay",
      "Umayyah bin Khalaf",
      "Walid bin Mughirah",
    ],
    correctIndex: 1,
    explanation:
      "Abdullah bin Ubay bin Salul adalah pemimpin kaum munafik di Madinah yang dikenal sering menentang Rasulullah Saw secara diam-diam.",
  },
  {
    id: 7,
    question: "Peristiwa Baiat Aqabah Kedua terjadi pada tahun...",
    options: ["620 M", "621 M", "622 M", "623 M"],
    correctIndex: 2,
    explanation:
      "Baiat Aqabah Kedua terjadi pada tahun 622 M, di mana 73 orang dari Yatsrib berbaiat kepada Rasulullah Saw dan mengundang beliau untuk hijrah ke Yatsrib.",
  },
  {
    id: 8,
    question:
      "Apa nama perjanjian yang mengatur kehidupan bersama di Madinah setelah hijrah?",
    options: [
      "Perjanjian Hudaibiyah",
      "Piagam Madinah",
      "Perjanjian Aqabah",
      "Piagam Makkah",
    ],
    correctIndex: 1,
    explanation:
      "Piagam Madinah (Mitsaq al-Madinah) adalah konstitusi pertama dalam Islam yang mengatur kehidupan bersama antara Muslim, Yahudi, dan kelompok lain di Madinah.",
  },
  {
    id: 9,
    question:
      "Ikatan persaudaraan antara Muslim Makkah dan Muslim Madinah disebut...",
    options: [
      "Ukhuwah Wathoniyah",
      "Persaudaraan Muhajirin dan Anshar",
      "Hilful Fudhul",
      "Persekutuan Quraisy",
    ],
    correctIndex: 1,
    explanation:
      "Rasulullah Saw mempersaudarakan kaum Muhajirin (Muslim dari Makkah) dengan kaum Anshar (Muslim Madinah) sebagai bentuk solidaritas dan persatuan umat Islam.",
  },
  {
    id: 10,
    question:
      "Perubahan paling mendasar yang terjadi di Madinah setelah hijrah Rasulullah Saw adalah...",
    options: [
      "Madinah menjadi pusat perdagangan terbesar",
      "Terwujudnya persatuan dan persaudaraan antar suku",
      "Madinah menjadi kerajaan militer",
      "Seluruh penduduk Madinah masuk Islam",
    ],
    correctIndex: 1,
    explanation:
      "Perubahan paling mendasar adalah terwujudnya persatuan dan persaudaraan yang menggantikan perpecahan suku, menjadikan Madinah sebagai simbol peradaban Islam.",
  },
];

// Timeline events data
export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  type: "conflict" | "pledge" | "migration" | "unity";
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: "617 M",
    title: "Perang Bu'ats",
    description:
      "Perang terakhir antara suku Aus dan Khazraj yang menunjukkan puncak perpecahan masyarakat Yatsrib. Kedua suku saling menghancurkan dan melemahkan.",
    type: "conflict",
  },
  {
    year: "621 M",
    title: "Baiat Aqabah Pertama",
    description:
      "12 orang dari Yatsrib berbaiat kepada Rasulullah Saw di bukit Aqabah. Mereka berjanji tidak menyekutukan Allah, tidak mencuri, dan tidak berzina.",
    type: "pledge",
  },
  {
    year: "622 M",
    title: "Baiat Aqabah Kedua",
    description:
      "73 orang laki-laki dan 2 perempuan dari Yatsrib berbaiat kepada Rasulullah Saw. Mereka siap melindungi Rasulullah dan mengundang beliau hijrah ke Yatsrib.",
    type: "pledge",
  },
  {
    year: "622 M",
    title: "Hijrah ke Madinah",
    description:
      "Rasulullah Saw bersama Abu Bakar Ash-Shiddiq hijrah dari Makkah ke Madinah. Peristiwa ini menjadi titik balik sejarah Islam dan awal peradaban baru.",
    type: "migration",
  },
  {
    year: "622 M",
    title: "Piagam Madinah",
    description:
      "Rasulullah Saw menyusun Piagam Madinah yang mengatur kehidupan bersama antara Muslim, Yahudi, dan kelompok lain. Ini adalah konstitusi tertulis pertama di dunia.",
    type: "unity",
  },
  {
    year: "622 M",
    title: "Persaudaraan Muhajirin & Anshar",
    description:
      "Rasulullah Saw mempersaudarakan kaum Muhajirin dengan kaum Anshar. Anshar berbagi harta, rumah, dan kehidupan mereka dengan saudara-saudara dari Makkah.",
    type: "unity",
  },
];

// Comparison data
export interface ComparisonItem {
  category: string;
  before: string;
  after: string;
  icon: string;
}

export const comparisonData: ComparisonItem[] = [
  {
    category: "Sosial",
    before: "Konflik antar suku, peperangan berkepanjangan antara Aus dan Khazraj, dendam dan permusuhan turun-temurun",
    after: "Persaudaraan Muhajirin-Anshar, persatuan dalam ikatan iman, saling membantu dan melindungi",
    icon: "👥",
  },
  {
    category: "Ekonomi",
    before: "Sistem riba yang mencekik, monopoli perdagangan oleh Yahudi, ketimpangan ekonomi tajam",
    after: "Keadilan ekonomi berdasarkan syariat, zakat dan infaq, perdagangan yang adil dan jujur",
    icon: "💰",
  },
  {
    category: "Budaya",
    before: "Tradisi Jahiliyyah, penyembahan berhala, khurafat, dan kebiasaan buruk seperti minum khamr",
    after: "Peradaban Islam yang mulia, ilmu pengetahuan, akhlak terpuji, dan ibadah kepada Allah",
    icon: "🏛️",
  },
  {
    category: "Persaudaraan",
    before: "Ashabiyah (fanatisme suku), perpecahan, dan permusuhan antar kelompok",
    after: "Ukhuwah Islamiyyah, persaudaraan atas dasar iman yang melampaui ikatan darah dan suku",
    icon: "🤝",
  },
  {
    category: "Politik",
    before: "Tidak ada pemerintahan terpusat, perebutan kekuasaan antar suku, chaos dan anarki",
    after: "Piagam Madinah sebagai konstitusi, kepemimpinan Rasulullah, stabilitas dan keadilan hukum",
    icon: "⚖️",
  },
];

// Stats data
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const statsData: StatItem[] = [
  {
    value: 3,
    suffix: "",
    label: "Kelompok Utama",
    description: "Aus, Khazraj, dan Yahudi — tiga kekuatan sosial utama di Yatsrib",
  },
  {
    value: 622,
    suffix: " M",
    label: "Tahun Hijrah",
    description: "Titik balik peradaban Islam dan kalender Hijriah",
  },
  {
    value: 47,
    suffix: "",
    label: "Pasal Piagam",
    description: "Piagam Madinah memuat 47 pasal yang mengatur kehidupan bersama",
  },
  {
    value: 10,
    suffix: " Tahun",
    label: "Masa Madinah",
    description: "Periode kepemimpinan Rasulullah Saw di Madinah hingga wafat",
  },
];

// Values data for slider
export interface ValueSlide {
  title: string;
  arabicTitle: string;
  description: string;
  gradient: string;
}

export const valuesData: ValueSlide[] = [
  {
    title: "Persaudaraan",
    arabicTitle: "الأخوة",
    description:
      "Rasulullah Saw mengajarkan bahwa persaudaraan atas dasar iman lebih kuat dari ikatan darah. Kaum Anshar rela berbagi separuh harta mereka dengan kaum Muhajirin, menunjukkan indahnya ukhuwah Islamiyyah.",
    gradient: "from-amber-900/40 via-yellow-900/20 to-transparent",
  },
  {
    title: "Toleransi",
    arabicTitle: "التسامح",
    description:
      "Piagam Madinah menjamin kebebasan beragama dan hak-hak setiap kelompok. Muslim, Yahudi, dan kelompok lain hidup berdampingan dengan damai di bawah aturan yang adil dan disepakati bersama.",
    gradient: "from-emerald-900/40 via-green-900/20 to-transparent",
  },
  {
    title: "Persatuan",
    arabicTitle: "الاتحاد",
    description:
      "Islam berhasil menyatukan suku-suku yang bermusuhan selama bertahun-tahun. Aus dan Khazraj yang dulunya saling berperang, kini bersatu dalam satu barisan di bawah panji Islam.",
    gradient: "from-blue-900/40 via-indigo-900/20 to-transparent",
  },
  {
    title: "Perdamaian",
    arabicTitle: "السلام",
    description:
      "Dari kota penuh konflik dan pertumpahan darah, Madinah bertransformasi menjadi kota yang damai dan bermartabat. Islam membawa perdamaian yang sejati melalui keadilan dan kasih sayang.",
    gradient: "from-rose-900/40 via-pink-900/20 to-transparent",
  },
];

// Story overlay data
export interface StorySegment {
  startProgress: number;
  endProgress: number;
  title: string;
  subtitle?: string;
  content?: string;
  alignment: "center" | "left" | "right";
  size: "display" | "headline" | "title";
}

export const storySegments: StorySegment[] = [
  {
    startProgress: 0.0,
    endProgress: 0.12,
    title: "Kota Yatsrib",
    subtitle: "Sebelum Islam",
    content: "Kota Subur dengan Konflik Sosial dan Keberagaman Suku",
    alignment: "center",
    size: "display",
  },
  {
    startProgress: 0.15,
    endProgress: 0.28,
    title: "Letak Geografis Yatsrib",
    content:
      "Kota oasis yang subur di tengah gurun Hijaz, dikelilingi dataran vulkanik dan pegunungan. Terkenal dengan perkebunan kurma dan anggur yang menjadi sumber kehidupan utama penduduknya.",
    alignment: "left",
    size: "title",
  },
  {
    startProgress: 0.30,
    endProgress: 0.43,
    title: "Suku Aus & Khazraj",
    content:
      "Dua suku Arab yang mendominasi Yatsrib, terjebak dalam siklus peperangan dan dendam turun-temurun. Perang Bu'ats menjadi puncak konflik yang melemahkan kedua suku.",
    alignment: "right",
    size: "title",
  },
  {
    startProgress: 0.45,
    endProgress: 0.58,
    title: "Kaum Yahudi di Yatsrib",
    content:
      "Menguasai perdagangan dan ekonomi melalui sistem riba. Tiga suku Yahudi utama — Bani Qainuqa, Bani Nadhir, dan Bani Quraizhah — memainkan peran politik dengan memecah belah Aus dan Khazraj.",
    alignment: "left",
    size: "title",
  },
  {
    startProgress: 0.60,
    endProgress: 0.70,
    title: "Kaum Musyrik & Munafik",
    content:
      "Abdullah bin Ubay bin Salul, pemimpin kaum musyrik, hampir dinobatkan sebagai raja Yatsrib sebelum Islam datang. Ia kemudian menjadi pemimpin kaum munafik setelah hijrah.",
    alignment: "right",
    size: "title",
  },
  {
    startProgress: 0.72,
    endProgress: 0.87,
    title: "Hijrah Rasulullah Saw",
    subtitle: "ke Madinah",
    content:
      "Dari kegelapan menuju cahaya. Rasulullah Saw membawa risalah perdamaian, persaudaraan, dan keadilan yang mengubah Yatsrib menjadi Madinah — kota peradaban.",
    alignment: "center",
    size: "headline",
  },
  {
    startProgress: 0.90,
    endProgress: 1.0,
    title: "Madinah",
    subtitle: "Simbol Persaudaraan dan Peradaban Islam",
    alignment: "center",
    size: "display",
  },
];

// Geography points data
export interface GeoPoint {
  id: string;
  title: string;
  description: string;
  x: number; // percentage position
  y: number;
  icon: string;
}

export const geographyPoints: GeoPoint[] = [
  {
    id: "oasis",
    title: "Oasis Yatsrib",
    description:
      "Sumber air utama yang menjadikan Yatsrib subur di tengah gurun. Air tanah yang melimpah memungkinkan pertanian berkembang pesat.",
    x: 45,
    y: 40,
    icon: "💧",
  },
  {
    id: "palm",
    title: "Perkebunan Kurma",
    description:
      "Kurma adalah komoditas utama Yatsrib. Perkebunan kurma tersebar luas dan menjadi sumber penghidupan utama penduduk.",
    x: 30,
    y: 55,
    icon: "🌴",
  },
  {
    id: "trade",
    title: "Jalur Perdagangan",
    description:
      "Yatsrib terletak di persimpangan jalur perdagangan utama antara Yaman di selatan dan Syam di utara.",
    x: 70,
    y: 30,
    icon: "🐪",
  },
  {
    id: "mountain",
    title: "Pegunungan Uhud",
    description:
      "Gunung Uhud terletak di utara Madinah, menjadi benteng alami dan saksi sejarah penting umat Islam.",
    x: 60,
    y: 20,
    icon: "⛰️",
  },
  {
    id: "market",
    title: "Pasar Yatsrib",
    description:
      "Pusat perdagangan yang dikuasai oleh kaum Yahudi. Praktik riba dan monopoli menjadi ciri khas aktivitas ekonomi di pasar ini.",
    x: 50,
    y: 65,
    icon: "🏪",
  },
];
