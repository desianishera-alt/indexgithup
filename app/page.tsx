import React from 'react';

// Catatan: Di lingkungan ini, kita menggunakan komponen fungsional standar.
// Jika di Next.js lokal, pastikan asset gambar tersedia atau gunakan placeholder.

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950 transition-colors duration-500">
      {/* Container Utama */}
      <main className="flex min-h-[80vh] w-full max-w-3xl flex-col items-center justify-between py-20 px-8 bg-white shadow-xl rounded-3xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 sm:items-start m-4">
        
        {/* Header Section */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left w-full">
          <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
            S
          </div>
          
          <div className="space-y-2">
            <h2 className="text-blue-600 dark:text-blue-400 font-medium tracking-widest uppercase text-sm">
              Siswa Rekayasa Perangkat Lunak
            </h2>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black dark:text-zinc-50">
              Halo, Saya Shera.
            </h1>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Saya adalah seorang pengembang perangkat lunak muda yang berfokus pada pembangunan aplikasi web yang efisien dan estetis. Selamat datang di portofolio digital saya.
          </p>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'SQL'].map((skill) => (
              <span key={skill} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-md text-sm border border-zinc-200 dark:border-zinc-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 mt-12 w-full sm:flex-row">
          <a
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-900 text-white px-8 text-sm font-semibold transition-all hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200 shadow-md"
            href="#projects"
          >
            Lihat Projek
          </a>
          <a
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-8 text-sm font-semibold transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800 dark:text-zinc-300"
            href="mailto:shera@example.com"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Footer info sederhana */}
        <footer className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-800 w-full text-zinc-500 text-xs flex justify-between items-center">
          <p>© 2024 Shera Portofolio</p>
          <div className="flex gap-4">
            <span className="hover:text-blue-500 cursor-pointer">GitHub</span>
            <span className="hover:text-blue-500 cursor-pointer">LinkedIn</span>
          </div>
        </footer>
      </main>
    </div>
  );
}