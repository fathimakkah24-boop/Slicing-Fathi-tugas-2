import { Search, Image } from "lucide-react";
import { FaFacebook, FaYoutube } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* NAVBAR */}
      <header className="flex items-center justify-between px-8 py-4 border-b">
        <div className="flex items-center gap-2 font-bold text-red-600 text-lg">
          {/* Ganti dengan logo asli, ini hanya placeholder bulat */}
          <div className="w-10 h-10 rounded-full bg-red-500" />
          NAMA WEBSITE
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <a href="#" className="hover:text-red-600">Tentang Kami</a>
          <a href="#" className="hover:text-red-600">Kemitraan</a>
          <a href="#" className="hover:text-red-600">Program</a>
          <a href="#" className="hover:text-red-600">Annual Report</a>
          <a href="#" className="hover:text-red-600">Bantuan</a>
          <Search className="w-4 h-4 cursor-pointer" />
        </nav>
      </header>

      {/* HERO / KONTEN UTAMA */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Selamat Datang di Website Kami
        </h1>
        <p className="text-gray-500 max-w-xl mb-8">
          Ubah teks ini sesuai kebutuhan tugas kamu. Bagian ini menggantikan
          area gelap bawaan Next.js dengan tampilan terang.
        </p>

        <div className="w-full max-w-2xl aspect-video bg-gray-100 rounded-xl flex items-center justify-center border">
          <span className="text-gray-400">Area untuk gambar / video</span>
        </div>
      </main>

      {/* FOOTER SOSIAL MEDIA */}
      <footer className="flex justify-center gap-4 py-6 border-t">
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
          <Facebook className="w-4 h-4 text-white" />
        </div>
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
          <Youtube className="w-4 h-4 text-white" />
        </div>
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
          <Image className="w-4 h-4 text-white" />
        </div>
      </footer>
    </div>
  );
}