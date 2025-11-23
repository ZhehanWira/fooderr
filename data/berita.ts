export interface Berita {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  image?: string;
}

export const beritaData: Berita[] = [
  {
    id: 1,
    title: "Foto Baru Dari Yang Kamu Follow Hari Ini!",
    slug: "Foto baru dari Leonardo Da Vincent",
    excerpt: "Foto baru dari Leonardo Da Vincent! Lihat sekarang juga!",
    content: "Deskripsi : New Photo I Took In Alberta, Canada. Really Enjoying The View Currently!",
    date: "2025-10-01",
    image: "/image/restaurant.jpg",
  },
  {
    id: 2,
    title: "Malang Baru Saja Membuka Cabang Photobooth Terkenal, Di Sponsori Oleh Galeria!",
    slug: "buka-cabang-baru-malang",
    excerpt: "Malang Baru Saja Membuka Cabang Photobooth Terkenal, Di Sponsori Oleh Galeria, Yuk Cek Dan Booking Sekarang!",
    content: "Grand opening akan diadakan pada tanggal 10 November. Banyak hadiah menarik.",
    date: "2025-10-12",
    image: "/image/bg.jpg",
  },
];