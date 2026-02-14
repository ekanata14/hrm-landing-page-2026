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
    date: "2024-03-10",
    time: "09:00 - 11:30 WITA",
    location: "Masjid Al-Ihsaan Sanur",
    category: "Kajian Rutin",
    image:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2070&auto=format&fit=crop",
    description:
      "Kajian spesial membahas manajemen hati dan adab bersosial media bagi generasi muda muslim.",
    content: `
      <p>Di era digital yang serba cepat, menjaga hati agar tetap bersih dan jernih adalah tantangan tersendiri. Kajian ini akan mengupas tuntas bagaimana kita sebagai pemuda muslim dapat memanfaatkan teknologi tanpa kehilangan jati diri.</p>
      <h3>Poin Pembahasan:</h3>
      <ul>
        <li>Adab bermedia sosial dalam Islam</li>
        <li>Manajemen waktu vs Scroll medsos</li>
        <li>Menjaga pandangan dan lisan</li>
      </ul>
    `,
  },
  {
    id: 2,
    title: "Ramadhan Youth Camp 2024",
    slug: "ramadhan-youth-camp-2024",
    date: "2024-03-25",
    time: "Full Day",
    location: "Camping Ground Bedugul",
    category: "Event Besar",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
    description:
      "Program intensif pesantren kilat dengan konsep alam terbuka untuk mempererat ukhuwah.",
    content: `
      <p>Ramadhan Youth Camp adalah program tahunan HRM Al-Ihsaan untuk mengisi bulan suci dengan kegiatan positif yang mendekatkan diri pada alam dan Sang Pencipta.</p>
    `,
  },
  {
    id: 3,
    title: "Bakti Sosial: Peduli Sesama",
    slug: "bakti-sosial-peduli-sesama",
    date: "2024-04-05",
    time: "08:00 - Selesai",
    location: "Panti Asuhan Sakinah",
    category: "Sosial",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
    description:
      "Kegiatan berbagi sembako dan santunan untuk adik-adik panti asuhan.",
    content: `
      <p>Mari berbagi kebahagiaan di bulan yang suci. Kegiatan ini bertujuan untuk menumbuhkan rasa empati dan kepedulian sosial anggota HRM.</p>
    `,
  },
  {
    id: 4,
    title: "Workshop Public Speaking",
    slug: "workshop-public-speaking",
    date: "2024-05-12",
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
    date: "2024-06-20",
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
];

const MOCK_ALBUMS = [
  {
    id: 1,
    title: "Kajian Rutin Bulanan",
    slug: "kajian-rutin-bulanan",
    cover:
      "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?q=80&w=1000&auto=format&fit=crop",
    date: "Setiap Ahad",
    count: 12,
    images: [
      {
        id: 101,
        src: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?q=80&w=1000&auto=format&fit=crop",
        alt: "Suasana Kajian",
      },
      {
        id: 102,
        src: "https://images.unsplash.com/photo-1626126525134-fbbc06607635?q=80&w=1000&auto=format&fit=crop",
        alt: "Sesi Tanya Jawab",
      },
      {
        id: 103,
        src: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1000&auto=format&fit=crop",
        alt: "Jamaah",
      },
    ],
  },
  {
    id: 2,
    title: "Ramadhan Camp 2023",
    slug: "ramadhan-camp-2023",
    cover:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
    date: "Ramadhan 1444H",
    count: 24,
    images: [
      {
        id: 201,
        src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
        alt: "Api Unggun",
      },
      {
        id: 202,
        src: "https://images.unsplash.com/photo-1504280390367-361c6d9e6342?q=80&w=2070&auto=format&fit=crop",
        alt: "Shalat Malam",
      },
      {
        id: 203,
        src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop",
        alt: "Hiking",
      },
    ],
  },
  {
    id: 3,
    title: "Bakti Sosial Peduli",
    slug: "bakti-sosial-peduli",
    cover:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
    date: "Desember 2023",
    count: 8,
    images: [
      {
        id: 301,
        src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
        alt: "Penyerahan Bantuan",
      },
      {
        id: 302,
        src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop",
        alt: "Foto Bersama",
      },
    ],
  },
  {
    id: 4,
    title: "Rihlah Tadabbur Alam",
    slug: "rihlah-tadabbur-alam",
    cover:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop",
    date: "Januari 2024",
    count: 15,
    images: [
      {
        id: 401,
        src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop",
        alt: "Pemandangan",
      },
      {
        id: 402,
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&auto=format&fit=crop",
        alt: "Games Outbond",
      },
    ],
  },
];

const MOCK_TEAM = [
  {
    id: 1,
    name: "Ahmad Fulan",
    role: "Ketua Umum",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Siti Aminah",
    role: "Sekretaris",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Rizky Ramadhan",
    role: "Bendahara",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
  },
  {
    id: 4,
    name: "Dewi Sartika",
    role: "Divisi Humas",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const simulateDelay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// API Functions with Mock Logic
export const getActivities = async () => {
  await simulateDelay();
  return MOCK_ACTIVITIES;
};

export const getActivityBySlug = async (slug) => {
  await simulateDelay();
  const activity = MOCK_ACTIVITIES.find((item) => item.slug === slug);
  return activity || null;
};

// Deprecated: getGallery returns Albums now, or flat images if compatible.
// Renaming to getAlbums for clarity, but keeping getGallery for backward campatibility if needed or just replacing it.
export const getAlbums = async () => {
  await simulateDelay();
  return MOCK_ALBUMS;
};

export const getAlbumBySlug = async (slug) => {
  await simulateDelay();
  return MOCK_ALBUMS.find((album) => album.slug === slug) || null;
};

export const getTeam = async () => {
  await simulateDelay();
  return MOCK_TEAM;
};

export default api;
