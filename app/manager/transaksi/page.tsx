import Link from "next/link";
import { beritaData } from "@/data/berita";

export default function BeritaPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-10 mt-15 text-blue-950">Berita Terbaru!</h1>

      <div className="space-y-4 ">
        {beritaData.map((b) => (
          <article key={b.id} className="border p-4 rounded bg-white">
            <Link href={`/manager/berita/${b.id}`} className="block">
              <h2 className="text-xl font-semibold text-blue-900 hover:transform-scale-105 transition-all duration-300">{b.title}</h2>
            </Link>
            <p className="text-sm text-gray-500">{b.date}</p>
            <p className="mt-2 text-gray-700">{b.excerpt}</p>
            <Link href={`/manager/berita/${b.id}`} className="text-sm text-blue-600 mt-2 inline-block">Baca selengkapnya →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}