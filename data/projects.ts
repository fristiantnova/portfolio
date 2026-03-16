export interface Project {
  id: string;
  title: string;
  category: "Web" | "Mobile" | "UI/UX";
  description: string;
  tags: string[];
  link: string;
  github: string;
  featured: boolean; // Menandakan proyek ditampilkan di halaman Beranda
}

export const projectsData: Project[] = [
  {
    id: "ecommerce-dash",
    title: "POS AGRICA NIAGA",
    category: "Web",
    description: "Aplikasi Point of Sales Koperasi Agrica Niaga yang digunakan untuk mempermudah transaksi jual beli dan mengelola stok barang.",
    tags: ["Next.js", "Tailwind CSS", "Recharts", "Prisma"],
    link: "https://portfolio-nine-cyan-bhaq4vln76.vercel.app/",
    github: "#",
    featured: true,
  },
  {
    id: "health-tracker",
    title: "Health Tracker App",
    category: "Mobile",
    description: "Aplikasi mobile cross-platform untuk memantau kesehatan, melacak kalori, dan menjadwalkan aktivitas fisik harian.",
    tags: ["React Native", "Firebase", "Redux"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    id: "corp-landing",
    title: "Corporate Landing Page",
    category: "Web",
    description: "Website company profile dengan performa SEO tinggi dan animasi interaktif yang elegan.",
    tags: ["Astro", "Tailwind CSS", "Framer Motion"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: "task-manager",
    title: "Task Management Tool",
    category: "Web",
    description: "Aplikasi produktivitas bergaya Kanban board dengan fitur kolaborasi real-time menggunakan WebSockets.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: "smart-home",
    title: "Smart Home Controller",
    category: "Mobile",
    description: "Antarmuka aplikasi untuk mengontrol perangkat IoT pintar di dalam rumah (lampu, suhu, keamanan).",
    tags: ["Flutter", "Dart", "IoT"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    id: "finance-ui",
    title: "Finance & Budgeting UI",
    category: "UI/UX",
    description: "Eksplorasi desain UI/UX untuk aplikasi perbankan digital dengan fokus pada kemudahan penggunaan dan aksesibilitas.",
    tags: ["Figma", "Prototyping"],
    link: "#",
    github: "#",
    featured: false,
  }
];

export const categoriesData = ["Semua", "Web", "Mobile", "UI/UX"];
