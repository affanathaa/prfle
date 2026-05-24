import Image from "next/image";
import { Github, Linkedin, Mail, Globe, Code2, User, Briefcase, MapPin, ExternalLink } from "lucide-react";

export default function FullProfilePage() {
  // Data Proyek agar mudah diedit
  const projects = [
    {
      title: "E-Commerce App",
      desc: "Platform toko online modern dengan fitur keranjang dan pembayaran otomatis.",
      img: "/projects/project1.jpg",
      tech: ["Next.js", "Tailwind", "Prisma"],
      link: "#"
    },
    {
      title: "Social Media Dashboard",
      desc: "Dashboard monitoring data statistik media sosial secara real-time.",
      img: "/projects/project2.jpg",
      tech: ["TypeScript", "Chart.js", "Firebase"],
      link: "#"
    }
  ];

  // Data Skill
  const skills = [
    { name: "Frontend (Next/React)", value: 90, color: "bg-blue-600" },
    { name: "Backend (Node.js)", value: 75, color: "bg-slate-700" },
    { name: "UI Design (Tailwind)", value: 85, color: "bg-cyan-500" },
    { name: "Database (PostgreSQL)", value: 70, color: "bg-indigo-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* --- HERO SECTION --- */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          
          {/* Foto Profil */}
          <div className="relative group">
            <div className="w-52 h-52 rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-cyan-300 p-1.5 shadow-2xl transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
                <Image 
                  src="/foto-profil.jpeg" 
                  alt="Admin Profile"
                  fill
                  priority
                  className="object-cover rounded-full"
                />
              </div>
            </div>
            <div className="absolute bottom-4 right-4 bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
          </div>

          {/* Info Utama */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full mb-4 border border-blue-100 uppercase tracking-widest">
              Available for Work
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-950 mb-4">
              I'm <span className="text-blue-600">Atha.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-medium mb-6 flex items-center gap-3 justify-center md:justify-start">
              <Briefcase className="text-blue-500" /> Frontend Development
            </p>
            <div className="flex items-center gap-4 justify-center md:justify-start text-slate-500">
              <span className="flex items-center gap-1.5 text-sm font-medium"><MapPin size={16} /> Malang, Indonesia</span>
              <span className="h-4 w-px bg-slate-300"></span>
              <span className="flex items-center gap-1.5 text-sm font-medium hover:text-blue-600 transition cursor-pointer"><Mail size={16} /> atha@example.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Kolom Kiri (Sidebar) */}
        <div className="lg:col-span-1 space-y-10">
          
          {/* Bio Card */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="flex items-center gap-3 font-bold text-xl mb-6 text-slate-900 uppercase tracking-wider">
              <User size={20} className="text-blue-600" /> About Me
            </h2>
            <p className="text-slate-600 leading-relaxed">
             Saya adalah siswa SMK Telkom dengan fokus studi di bidang
              Rekayasa Perangkat Lunak. Memiliki ketertarikan mendalam 
              pada dunia Frontend Development, saya senang mentransformasi ide 
              kreatif menjadi antarmuka web yang responsif dan user-friendly. Saat ini, saya aktif mendalami ekosistem React dan Next.js untuk membangun aplikasi web yang modern dan performan.
            </p>
          </section>

          {/* Skills Card */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="flex items-center gap-3 font-bold text-xl mb-6 text-slate-900 uppercase tracking-wider">
              <Code2 size={20} className="text-blue-600" /> Core Skills
            </h2>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-bold mb-2 text-slate-700">
                    <span>{skill.name}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full border border-slate-200">
                    <div 
                      className={`${skill.color} h-full rounded-full transition-all duration-1000`} 
                      style={{ width: `${skill.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Kolom Kanan (Projects) */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-3xl font-black text-slate-950 uppercase">Selected Projects</h2>
            <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {projects.map((project, i) => (
              <div key={i} className="group bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row hover:shadow-2xl hover:border-blue-100 transition-all duration-300">
                
                {/* Image Project */}
                <div className="relative w-full md:w-72 h-52 md:h-auto overflow-hidden">
                  <Image 
                    src={project.img} 
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Details Project */}
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition leading-none">
                        {project.title}
                      </h3>
                      <a href={project.link} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                    <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-50">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black text-slate-900 mb-2">Let's work together.</h2>
            <p className="text-slate-500">Menerima jasa pembuatan website dan konsultasi IT.</p>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 text-white hover:bg-blue-600 transition shadow-lg"><Github size={20} /></a>
            <a href="#" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 text-white hover:bg-blue-700 transition shadow-lg"><Linkedin size={20} /></a>
            <a href="mailto:admin@example.com" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-rose-600 text-white hover:bg-rose-700 transition shadow-lg"><Mail size={20} /></a>
          </div>
        </div>
        <p className="text-center text-slate-400 text-xs mt-12">
          © {new Date().getFullYear()} Admin Profile • Built with Next.js 15
        </p>
      </footer>
    </div>
  );
}