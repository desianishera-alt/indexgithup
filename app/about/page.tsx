'use client';

import React from 'react';

export default function App() {
  return (
    <div className="bg-[#0f172a] text-[#f8fafc] min-h-screen selection:bg-blue-500/30 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Load Fonts via CSS-in-JS style tag to avoid Next.js parsing errors */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700&family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap');
        
        .code-snippet {
            font-family: 'JetBrains Mono', monospace;
            background: #1e293b;
            border-left: 4px solid #3b82f6;
        }

        .skill-tag {
            background: rgba(59, 130, 246, 0.1);
            border: 1px solid rgba(59, 130, 246, 0.2);
            transition: all 0.3s ease;
        }

        .skill-tag:hover {
            background: rgba(59, 130, 246, 0.3);
            transform: translateY(-2px);
        }

        .glow-blue {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }

        .timeline-dot {
            width: 12px;
            height: 12px;
            background: #3b82f6;
            box-shadow: 0 0 10px #3b82f6;
        }
      `}} />

      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tight flex items-center gap-2">
            <span className="text-blue-500 font-mono">&gt;_</span>
            <span className="text-white">DEV<span className="text-blue-500">PRO.</span></span>
          </a>
          <div className="hidden md:flex space-x-8 text-sm font-semibold">
            <a href="#" className="text-slate-400 hover:text-white transition">Home</a>
            <a href="#" className="text-blue-500">About (RPL)</a>
            <a href="#" className="text-slate-400 hover:text-white transition">Projects</a>
            <button className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition">Let's Talk</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Tersedia untuk Freelance
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Fokus pada <br /><span className="text-blue-500">Software Architecture.</span>
            </h1>
            <div className="code-snippet p-4 rounded-xl mb-8">
              <p className="text-blue-400 text-sm italic font-mono">// Biodata.json</p>
              <p className="text-slate-300 font-mono text-sm leading-relaxed">
                {`{ "nama": "[Nama Kamu]", "umur": 18, "role": "Software Engineer", "passion": "Clean Code" }`}
              </p>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed">
              Siswa lulusan Rekayasa Perangkat Lunak (RPL) yang berdedikasi tinggi dalam membangun aplikasi yang efisien, skalabel, dan user-centric.
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden glow-blue border-2 border-blue-500/30 bg-slate-800 flex flex-col items-center justify-center text-slate-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-32 h-32 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-mono text-sm">/assets/profile_img.bin</span>
            </div>
            <div className="absolute -top-6 -right-6 bg-blue-600 p-4 rounded-2xl shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Matrix */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2 tracking-tight italic text-blue-500">01. Skill Matrix</h2>
              <p className="text-slate-400 uppercase tracking-[0.2em] text-sm">Kemampuan Teknis RPL</p>
            </div>
            <div className="h-px flex-grow bg-slate-800 mx-8 hidden md:block"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700">
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-6 text-blue-500 font-bold">FE</div>
              <h3 className="text-xl font-bold mb-4">Frontend Development</h3>
              <div className="flex flex-wrap gap-2">
                {['HTML5', 'TailwindCSS', 'JavaScript', 'React.js'].map(skill => (
                  <span key={skill} className="skill-tag px-3 py-1 rounded-md text-xs font-mono">{skill}</span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700">
              <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center mb-6 text-green-500 font-bold">BE</div>
              <h3 className="text-xl font-bold mb-4">Backend & Database</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'PHP / Laravel', 'MySQL', 'PostgreSQL'].map(skill => (
                  <span key={skill} className="skill-tag px-3 py-1 rounded-md text-xs font-mono">{skill}</span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center mb-6 text-purple-500 font-bold">DX</div>
              <h3 className="text-xl font-bold mb-4">Dev Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['Git / GitHub', 'Postman', 'VS Code', 'Docker'].map(skill => (
                  <span key={skill} className="skill-tag px-3 py-1 rounded-md text-xs font-mono">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 text-center italic text-blue-500">02. Journey Log</h2>
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="relative pl-10 border-l border-slate-700">
            <div className="absolute -left-[6px] top-1 timeline-dot rounded-full"></div>
            <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800">
              <span className="text-blue-500 text-sm font-bold">2023 - Sekarang</span>
              <h4 className="text-xl font-bold mt-1">Fullstack Freelancer</h4>
              <p className="text-slate-400 mt-2 text-sm leading-relaxed">Mengerjakan berbagai projek sistem informasi sekolah dan profil perusahaan menggunakan Laravel dan Tailwind CSS.</p>
            </div>
          </div>
          <div className="relative pl-10 border-l border-slate-700">
            <div className="absolute -left-[6px] top-1 timeline-dot rounded-full"></div>
            <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800">
              <span className="text-blue-500 text-sm font-bold">2021 - 2024</span>
              <h4 className="text-xl font-bold mt-1">SMK Rekayasa Perangkat Lunak</h4>
              <p className="text-slate-400 mt-2 text-sm leading-relaxed">Mendalami algoritma, struktur data, dan metodologi pengembangan perangkat lunak (Agile & Waterfall).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-800 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 italic">Let's build the <span className="text-blue-500">Future</span> together.</h2>
          <p className="text-slate-500 text-sm">© 2024 RPL Specialist. Managed with passion.</p>
        </div>
      </footer>
    </div>
  );
}