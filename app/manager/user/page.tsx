import Image from "next/image";

export default function UserPage() {
  return (
    <div className="max-w-3xl mt-15 mx-auto bg-white-50 p-6 rounded shadow">
      <div className="flex items-center gap-6">
        <Image src="/image/profile.jpg" alt="profile" width={96} height={96} className="rounded-full" />
        <div>
          <h2 className="text-2xl text-blue-950 *:font-bold">Nama Manager</h2>
          <p className="text-sm text-blue-800">manager@fooder.com</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold text-blue-950 ">Tentang</h3>
        <p className="text-sm mt-1 text-blue-950 ">Saya seorang siswa, yang bercita2 ingin menjadi fotografer.</p>
      </div>
    </div>
  );
}