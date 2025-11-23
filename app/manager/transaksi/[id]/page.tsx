import Link from "next/link";
import { beritaData } from "@/data/berita";

export default function BeritaDetail({ params }: { params: { id: string } }) {
  const post = beritaData.find((p) => p.id === parseInt(params.id));
  if (!post) return <div>Berita tidak ditemukan</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <Link href="/manager/berita" className="text-sm text-blue-600">← Kembali ke berita</Link>
      <h1 className="text-2xl font-bold mt-2">{post.title}</h1>
      <p className="text-sm text-gray-500">{post.date}</p>
      <div className="mt-4 text-gray-700 whitespace-pre-line">{post.content}</div>
    </div>
  );
}