import axios from "axios";

// Create generic axios instance
const api = axios.create({
  baseURL: "https://api.hrm-alihsaan.org/v1", // Placeholder base URL
  timeout: 10000,
});

// Mock Data
// Mock Data
const MOCK_ACTIVITIES = [
  {
    id: 1,
    title: "Menata Hati di Era Digital",
    slug: "menata-hati-di-era-digital",
    activity_date: "2024-03-10",
    published_at: "2024-03-01",
    time: "09:00 - 11:30 WITA",
    location: "Masjid Al-Ihsaan Sanur",
    category: "Kajian Rutin",
    image:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2070&auto=format&fit=crop",
    description:
      "Kajian spesial membahas manajemen hati dan adab bersosial media bagi generasi muda muslim.",
    contentBlocks: [
      {
        type: "text",
        content: `
          <p class="lead text-xl font-medium mb-6">Di era digital yang serba cepat, menjaga hati agar tetap bersih dan jernih adalah tantangan tersendiri. Kajian ini akan mengupas tuntas bagaimana kita sebagai pemuda muslim dapat memanfaatkan teknologi tanpa kehilangan jati diri.</p>
          <p>Acara ini dilaksanakan dengan penuh khidmat di Masjid Al-Ihsaan, dihadiri oleh ratusan pemuda dari berbagai daerah di Denpasar. Antusiasme peserta terlihat dari membludaknya jamaah yang hadir sejak pagi hari, memenuhi ruang utama hingga selasar masjid.</p>
          <p>Ustadz pemateri membuka kajian dengan mengingatkan pentingnya <strong>"Tazkiyatun Nafs"</strong> (penyucian jiwa) di tengah gempuran informasi yang tak terbendung. Beliau menekankan bahwa gadget hanyalah alat, sedangkan hati adalah rajanya. Jika hati baik, maka penggunaan alat pun akan membawa kebaikan.</p>
        `,
      },
      {
        type: "gallery",
        images: [
          "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?q=80&w=1000&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1626126525134-fbbc06607635?q=80&w=1000&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1000&auto=format&fit=crop",
        ],
        caption: "Antusiasme jamaah dalam menyimak materi yang disampaikan.",
      },
      {
        type: "text",
        content: `
          <h3>Tantangan Pemuda di Era Medsos</h3>
          <p>Salah satu poin menarik yang dibahas adalah fenomena <em>FOMO (Fear of Missing Out)</em> yang sering menghinggapi generasi Z. Perasaan cemas jika tertinggal tren ini seringkali membuat kita lalai dari kewajiban utama. Pemateri memberikan tips praktis:</p>
          <ul class="list-disc pl-6 space-y-2 mb-6">
            <li><strong>Batasi Waktu Layar:</strong> Gunakan fitur digital wellbeing untuk mengontrol durasi penggunaan aplikasi.</li>
            <li><strong>Unfollow Akun Toxic:</strong> Bersihkan timeline dari konten yang tidak bermanfaat atau memicu penyakit hati.</li>
            <li><strong>Perbanyak Interaksi Nyata:</strong> Jangan sampai yang jauh mendekat, tapi yang dekat (keluarga/sahabat) malah menjauh.</li>
          </ul>
          <p>Diskusi semakin hangat ketika sesi tanya jawab dibuka. Banyak peserta yang curhat mengenai sulitnya istiqomah menjaga pandangan di media sosial. Solusi yang ditawarkan adalah dengan menyibukkan diri dalam kegiatan positif, seperti bergabung dengan komunitas remaja masjid.</p>
        `,
      },
      {
        type: "gallery",
        images: [
          "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop",
        ],
        caption: "Sesi diskusi kelompok dan sharing antar peserta.",
      },
      {
        type: "text",
        content: `
          <h3>Kesimpulan dan Harapan</h3>
          <p>Kajian ditutup dengan muhasabah singkat dan doa bersama. Suasana haru menyelimuti ruangan ketika doa dipanjatkan, memohon agar hati kita senantiasa ditetapkan di atas agama-Nya.</p>
          <p>Kami berharap kegiatan seperti ini dapat menjadi oase spiritual bagi pemuda Denpasar. Insya Allah, HRM Al-Ihsaan akan terus berkomitmen menyelenggarakan kajian berkualitas setiap bulannya.</p>
          <blockquote class="border-l-4 border-brand-blue pl-4 italic text-gray-600 my-6 bg-gray-50 p-4 rounded-r-lg">
            "Barangsiapa yang menempuh jalan untuk menuntut ilmu, maka Allah akan mudahkan baginya jalan menuju surga."
          </blockquote>
          <p>Sampai jumpa di kajian berikutnya!</p>
        `,
      },
    ],
  },
  {
    id: 2,
    title: "Ramadhan Youth Camp 2024",
    slug: "ramadhan-youth-camp-2024",
    activity_date: "2024-03-25",
    published_at: "2024-03-10",
    time: "Full Day",
    location: "Camping Ground Bedugul",
    category: "Event Besar",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
    description:
      "Program intensif pesantren kilat dengan konsep alam terbuka untuk mempererat ukhuwah.",
    contentBlocks: [
      {
        type: "text",
        content: `
          <p>Ramadhan Youth Camp adalah program tahunan HRM Al-Ihsaan untuk mengisi bulan suci dengan kegiatan positif yang mendekatkan diri pada alam dan Sang Pencipta.</p>
        `,
      },
      {
        type: "gallery",
        images: [
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1504280390367-361c6d9e6342?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop",
        ],
        caption: "Kegiatan outdoor dan shalat berjamaah di alam terbuka.",
      },
    ],
  },
  {
    id: 3,
    title: "Bakti Sosial: Peduli Sesama",
    slug: "bakti-sosial-peduli-sesama",
    activity_date: "2024-04-05",
    published_at: "2024-03-20",
    time: "08:00 - Selesai",
    location: "Panti Asuhan Sakinah",
    category: "Sosial",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
    description:
      "Kegiatan berbagi sembako dan santunan untuk adik-adik panti asuhan.",
    contentBlocks: [
      {
        type: "text",
        content: `
          <p>Mari berbagi kebahagiaan di bulan yang suci. Kegiatan ini bertujuan untuk menumbuhkan rasa empati dan kepedulian sosial anggota HRM.</p>
        `,
      },
      {
        type: "gallery",
        images: [
          "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop",
        ],
        caption: "Penyerahan bantuan secara simbolis.",
      },
    ],
  },
  {
    id: 4,
    title: "Workshop Public Speaking",
    slug: "workshop-public-speaking",
    activity_date: "2024-05-12",
    published_at: "2024-04-25",
    time: "10:00 - 15:00 WITA",
    location: "Aula Masjid Al-Ihsaan",
    category: "Pelatihan",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop",
    description:
      "Pelatihan public speaking untuk meningkatkan kepercayaan diri da'i muda.",
    content:
      "<p>Kuasai seni berbicara di depan umum dengan percaya diri dan memukau.</p>",
  },
  {
    id: 5,
    title: "Futsal Cup Antar Remaja",
    slug: "futsal-cup-antar-remaja",
    activity_date: "2024-06-20",
    published_at: "2024-06-01",
    time: "08:00 - Selesai",
    location: "Sanur Futsal Arena",
    category: "Olahraga",
    image:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2070&auto=format&fit=crop",
    description:
      "Turnamen futsal persahabatan antar remaja masjid se-Denpasar Selatan.",
    content:
      "<p>Menjungjung tinggi sportivitas dan mempererat tali silaturahmi antar remaja masjid.</p>",
  },
  {
    id: 6,
    title: "Belajar Al-Quran Bersama",
    slug: "belajar-al-quran-bersama",
    activity_date: "2024-07-05",
    published_at: "2024-06-25",
    time: "16:00 - 17:30 WITA",
    location: "Masjid Al-Ihsaan",
    category: "Pendidikan",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=2070&auto=format&fit=crop",
    description:
      "Program bimbingan tahsin dan tahfidz untuk remaja pemula hingga tingkat lanjut.",
    content:
      "<p>Memperbaiki bacaan Al-Quran adalah langkah awal dalam mentadabburi isinya.</p>",
  },
  {
    id: 7,
    title: "Festival Anak Sholeh",
    slug: "festival-anak-sholeh",
    activity_date: "2024-08-17",
    published_at: "2024-08-01",
    time: "08:00 - 15:00 WITA",
    location: "Halaman Masjid Al-Ihsaan",
    category: "Event Besar",
    image:
      "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=2070&auto=format&fit=crop",
    description:
      "Perlombaan azan, hafalan surat pendek, dan mewarnai untuk adik-adik TPA.",
    content:
      "<p>Meriahkan hari kemerdekaan dengan semangat mencetak generasi Rabbani.</p>",
  },
  {
    id: 8,
    title: "Donor Darah Rutin",
    slug: "donor-darah-rutin",
    activity_date: "2024-09-10",
    published_at: "2024-09-01",
    time: "09:00 - 12:00 WITA",
    location: "Aula Masjid",
    category: "Sosial",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1000&auto=format&fit=crop",
    description:
      "Setetes darah anda sangat berarti bagi mereka yang membutuhkan. Kerjasama dengan PMI Denpasar.",
    content: "<p>Kegiatan sosial rutin setiap 3 bulan sekali.</p>",
  },
  {
    id: 9,
    title: "Seminar Pra-Nikah",
    slug: "seminar-pra-nikah",
    activity_date: "2024-10-05",
    published_at: "2024-09-20",
    time: "09:00 - 15:00 WITA",
    location: "Hotel Grand Sanur",
    category: "Edukasi",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=2069&auto=format&fit=crop",
    description:
      "Mempersiapkan bekal ilmu syar'i dan psikologis sebelum melangkah ke jenjang pernikahan.",
    content:
      "<p>Membangun keluarga sakinah dimulai dari persiapan yang matang.</p>",
  },
  {
    id: 10,
    title: "Mabit & Tahajud Berjamaah",
    slug: "mabit-tahajud",
    activity_date: "2024-11-20",
    published_at: "2024-11-10",
    time: "20:00 - Subuh",
    location: "Masjid Al-Ihsaan",
    category: "Spiritual",
    image:
      "https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=2074&auto=format&fit=crop",
    description:
      "Malam bina iman dan taqwa untuk mengisi ulang baterai spiritual kita.",
    content:
      "<p>Rasakan kenikmatan bermunajat di sepertiga malam terakhir.</p>",
  },
  {
    id: 11,
    title: "Pelatihan Desain Grafis",
    slug: "pelatihan-desain-grafis",
    activity_date: "2024-12-15",
    published_at: "2024-12-01",
    time: "10:00 - 14:00 WITA",
    location: "Lab Komputer HRM",
    category: "Skill",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b7993143d2d?q=80&w=2070&auto=format&fit=crop",
    description:
      "Belajar membuat poster dakwah yang menarik menggunakan Canva dan Photoshop.",
    content:
      "<p>Dakwah visual kini menjadi ujung tombak penyebaran kebaikan di media sosial.</p>",
  },
  {
    id: 12,
    title: "Kunjungan Tokoh Agama",
    slug: "kunjungan-tokoh-agama",
    activity_date: "2025-01-10",
    published_at: "2024-12-25",
    time: "19:30 - Selesai",
    location: "Masjid Al-Ihsaan",
    category: "Event Besar",
    image:
      "https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=2070&auto=format&fit=crop",
    description: "Tabligh Akbar spesial bersama Ustadz kondang nasional.",
    content:
      "<p>Jangan lewatkan kesempatan menimba ilmu langsung dari ahlinya.</p>",
  },
  {
    id: 13,
    title: "Buka Puasa Bersama Yatim",
    slug: "bukber-yatim",
    activity_date: "2025-03-20",
    published_at: "2025-03-01",
    time: "17:00 - 19:00 WITA",
    location: "Halaman Masjid",
    category: "Sosial",
    image:
      "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?q=80&w=2070&auto=format&fit=crop",
    description:
      "Berbagi keceriaan berbuka puasa bersama 100 anak yatim piatu.",
    content: "<p>Kebahagiaan mereka adalah keberkahan bagi kita semua.</p>",
  },
  {
    id: 14,
    title: "Rihlah ke Kebun Raya",
    slug: "rihlah-kebun-raya",
    activity_date: "2025-05-01",
    published_at: "2025-04-15",
    time: "07:00 - 15:00 WITA",
    location: "Kebun Raya Bedugul",
    category: "Rekreasi",
    image:
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
    description: "Refreshing sejenak menikmati keindahan alam ciptaan Allah.",
    content: "<p>Tadabbur alam untuk menyegarkan pikiran dan hati.</p>",
  },
  {
    id: 15,
    title: "Diskusi Buku Islam",
    slug: "diskusi-buku",
    activity_date: "2025-06-15",
    published_at: "2025-06-01",
    time: "16:00 - 17:30 WITA",
    location: "Perpustakaan Masjid",
    category: "Edukasi",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1974&auto=format&fit=crop",
    description: "Bedah buku 'Riyadhus Shalihin' karya Imam An-Nawawi.",
    content:
      "<p>Menyelami mutiara hikmah dari kitab-kitab ulama terdahulu.</p>",
  },
];

const MOCK_ANNOUNCEMENTS = [
  {
    id: 1,
    type: "event",
    title: "Ramadhan Youth Camp 2024",
    date: "25-27 Maret 2024",
    location: "Bedugul",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
    slug: "ramadhan-youth-camp-2024",
    description:
      "Program pesantren kilat 3 hari 2 malam untuk remaja dengan konsep alam.",
    content:
      "<p>Kegiatan ini bertujuan untuk melatih kemandirian dan mempererat ukhuwah antar remaja masjid. Diisi dengan qiyamul lail, tadabbur alam, dan materi kepemimpinan.</p>",
  },
  {
    id: 2,
    type: "announcement",
    title: "Penerimaan Anggota Baru HRM",
    date: "1 - 30 April 2024",
    location: "Sekretariat HRM",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop",
    slug: "penerimaan-anggota-baru",
    description:
      "Mari bergabung bersama barisan pemuda pemudi masjid Al-Ihsaan.",
    content:
      "<p>Terbuka untuk seluruh remaja muslim usia 15-25 tahun yang berdomisili di Denpasar dan sekitarnya. Dapatkan pengalaman berorganisasi dan teman hijrah yang asyik!</p>",
  },
  {
    id: 3,
    type: "event",
    title: "Kajian Akbar: Pemuda Kahfi",
    date: "10 April 2024",
    location: "Masjid Al-Ihsaan",
    image:
      "https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1000&auto=format&fit=crop",
    slug: "kajian-akbar-pemuda-kahfi",
    description: "Tabligh akbar spesial menyambut malam Nuzulul Quran.",
    content:
      "<p>Meneladani keteguhan iman pemuda Ashabul Kahfi di tengah fitnah akhir zaman. Bersama Ustadz Hanan Attaki (Tentative).</p>",
  },
  {
    id: 4,
    type: "announcement",
    title: "Donasi Palestine: Tahap 2",
    date: "Hingga 20 Mei 2024",
    location: "Online / Offline",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop",
    slug: "donasi-palestine",
    description:
      "Salurkan bantuan terbaik anda untuk saudara kita di Palestina.",
    content:
      "<p>Bantuan akan disalurkan dalam bentuk obat-obatan, selimut, dan bahan makanan. Transfer melalui BSI 1234567890 a.n HRM Al-Ihsaan.</p>",
  },
];

const MOCK_TEAM = [
  {
    id: 1,
    name: "Ustadz H. Ahmad",
    role: "Pembina Utama",
    image:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1000&auto=format&fit=crop",
    bio: "Lulusan Al-Azhar Kairo, aktif membina generasi muda sejak 2010.",
  },
  {
    id: 2,
    name: "Muhammad Rizky",
    role: "Ketua HRM",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    bio: "Mahasiswa Teknik Informatika yang berdedikasi tinggi untuk kemajuan dakwah masjid.",
  },
  {
    id: 3,
    name: "Aisyah Putri",
    role: "Sekretaris",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop",
    bio: "Aktif mengorganisir kegiatan kemuslimate dan administrasi organisasi.",
  },
  {
    id: 4,
    name: "Fajar Santoso",
    role: "Koordinator Dakwah",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
    bio: "Kreatif dan inovatif dalam merancang program-program dakwah kekinian.",
  },
];

// Utility to simulate network delay
const simulateDelay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Helper to transform Activity to Album
const transformActivityToAlbum = (activity) => {
  let images = [];

  // Add main image as the first image in gallery
  if (activity.image) {
    images.push({
      id: `main-${activity.id}`,
      src: activity.image,
      alt: activity.title,
    });
  }

  // Extract images from contentBlocks
  if (activity.contentBlocks) {
    activity.contentBlocks.forEach((block, bIdx) => {
      if (block.type === "gallery" && block.images) {
        block.images.forEach((img, imgIdx) => {
          images.push({
            id: `block-${bIdx}-img-${imgIdx}`,
            src: img,
            alt: `${activity.title} - ${imgIdx + 1}`,
          });
        });
      }
    });
  }

  return {
    id: activity.id,
    title: activity.title,
    slug: activity.slug,
    cover: activity.image,
    date: activity.activity_date,
    count: images.length,
    images: images,
  };
};

// API Functions with Mock Logic
export const getActivities = async () => {
  await simulateDelay();
  return MOCK_ACTIVITIES;
};

export const getAnnouncements = async () => {
  console.log("api.js: getAnnouncements called");
  await simulateDelay();
  return MOCK_ANNOUNCEMENTS;
};

export const getActivityBySlug = async (slug) => {
  await simulateDelay();
  const activity = MOCK_ACTIVITIES.find((item) => item.slug === slug);
  return activity || null;
};

// getGallery returns Albums derived from MOCK_ACTIVITIES
export const getAlbums = async () => {
  await simulateDelay();
  // Filter activities that have contentBlocks or images to be valid albums
  // But strictly speaking, all activities can be albums if they have at least a cover image.
  return MOCK_ACTIVITIES.map(transformActivityToAlbum);
};

export const getAlbumBySlug = async (slug) => {
  await simulateDelay();
  const activity = MOCK_ACTIVITIES.find((item) => item.slug === slug);
  return activity ? transformActivityToAlbum(activity) : null;
};

export const getTeam = async () => {
  await simulateDelay();
  return MOCK_TEAM;
};

export default api;
