import React from "react";
import Link from "next/link";


const CURRENT_MOVIES = [
  { id: 1, title: "Monster", duration: "126 Menit", img: "/poster/monster-poster.png" },
  { id: 2, title: "Into the Spider-Verse", duration: "140 Menit", img: "/poster/itsp-poster.png" },
  { id: 3, title: "Project Hail Mary", duration: "105 Menit", img: "/poster/phm-poster.png" },
  { id: 4, title: "Legally Blonde", duration: "96 Menit", img: "/poster/legallyblonde-poster.png" },
  { id: 5, title: "Knives Out", duration: "130 Menit", img: "/poster/knivesout-poster.png" },
];

const COMING_SOON = [
  { id: 1, title: "The Legend of Aang", img: "/poster/aang-poster.png" },
  { id: 2, title: "Peach and Me", img: "/poster/pam-poster.png" },
  { id: 3, title: "One Piece", img: "/poster/op-poster.png" },
  { id: 4, title: "A Silent Voice", img: "/poster/asv-poster.png" },
];

const PREMIUM_LOCATIONS = [
  { id: 1, name: "Plaza Senayan XXI", type: "IMAX & The Premiere", city: "Jakarta Selatan" },
  { id: 2, name: "Kelapa Gading IMAX", type: "IMAX 3D", city: "Jakarta Utara" },
  { id: 3, name: "St. Moritz XXI", type: "The Premiere", city: "Jakarta Barat" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-emerald-50 to-emerald-100/60 text-zinc-900 font-body scroll-smooth">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
          <Link href="#">
            <img src="/logo/logo-xxi.png" alt="Cinema XXI" className="h-8 md:h-10 object-contain drop-shadow-sm" />
          </Link>
          <nav className="flex gap-4 md:gap-6 text-xs md:text-sm font-semibold tracking-wide text-zinc-600">
            <a href="#about" className="hover:text-emerald-700 transition-colors">About</a>
            <a href="#lokasi" className="hover:text-emerald-700 transition-colors">Location</a>
            <a href="#movies" className="hover:text-emerald-700 transition-colors">Movies</a>
            <a href="#coming-soon" className="hover:text-emerald-700 transition-colors">Soon</a>
            <a href="#food" className="hover:text-emerald-700 transition-colors">F&B</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto pb-20">
        
        {/* HERO SECTION */}
        <section className="w-full h-[60vh] bg-emerald-900 flex flex-col items-center justify-center relative mt-4 md:rounded-2xl overflow-hidden shadow-xl border border-emerald-100">
        
            <img 
              src="/bkg/hero-bkg.png" 
              alt="Cinema Hero" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Konten Hero (Pastikan ada relative z-10 agar posisinya di atas tint) */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <img src="/logo/Cinema-XXI-logo.svg" alt="Cinema XXI" className="h-20 md:h-32 object-contain drop-shadow-lg mb-4" />
            <p className="text-emerald-50 text-sm md:text-lg font-medium tracking-[0.2em] drop-shadow-md">PENGALAMAN MENONTON TERBAIK</p>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="py-16 px-4 text-center scroll-mt-16">
          <h2 className="text-3xl font-heading font-bold text-emerald-800 mb-4">Tentang Kami</h2>
          <p className="text-zinc-600 max-w-3xl mx-auto leading-relaxed text-sm md:text-base">
            Cinema XXI merupakan kelompok bioskop terbesar di Indonesia yang telah berkiprah selama lebih dari 35 tahun. Kami berkomitmen menyajikan pengalaman hiburan tanpa kompromi melalui fasilitas teater mutakhir, proyektor laser generasi terbaru, sistem audio Dolby Atmos, dan kenyamanan premium.
          </p>
        </section>

        {/* LOKASI & STATISTIK BIOSKOP */}
        <section id="lokasi" className="py-12 px-4 scroll-mt-16 border-y border-emerald-100 bg-white/60 backdrop-blur-sm rounded-2xl mb-12 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold text-emerald-800 mb-2">Jejaring Bioskop Kami</h2>
            <p className="text-zinc-500 text-sm">Tersebar luas dari Sabang hingga Merauke.</p>
          </div>

          {/* Statistik */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-10">
            <div className="text-center">
              <div className="text-4xl font-heading font-black text-emerald-700">240+</div>
              <div className="text-yellow-600 text-xs font-bold tracking-widest mt-1 uppercase">Lokasi Bioskop</div>
            </div>
            <div className="text-center border-l border-emerald-200 pl-4 md:pl-12">
              <div className="text-4xl font-heading font-black text-emerald-700">1.300+</div>
              <div className="text-yellow-600 text-xs font-bold tracking-widest mt-1 uppercase">Layar Aktif</div>
            </div>
            <div className="text-center border-l border-emerald-200 pl-4 md:pl-12">
              <div className="text-4xl font-heading font-black text-emerald-700">60+</div>
              <div className="text-yellow-600 text-xs font-bold tracking-widest mt-1 uppercase">Kota Terjangkau</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Map Image Pengganti iFrame */}
            <div className="w-full h-64 md:h-80 bg-emerald-50 rounded-xl overflow-hidden border border-emerald-100 shadow-inner relative group flex items-center justify-center p-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Indonesia_location_map.svg/1024px-Indonesia_location_map.svg.png" 
                alt="Peta Indonesia" 
                className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 mix-blend-multiply"
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-md border border-emerald-200 text-xs font-bold text-emerald-800 shadow-sm">
                Peta Persebaran XXI
              </div>
            </div>

            {/* List Premium Location */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-heading font-bold text-emerald-800 border-b border-emerald-200 pb-2">Destinasi Premium</h3>
              {PREMIUM_LOCATIONS.map((loc) => (
                <div key={loc.id} className="bg-white p-4 rounded-lg border border-zinc-200 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex justify-between items-center group">
                  <div>
                    <h4 className="font-bold text-zinc-800 group-hover:text-emerald-700 transition-colors">{loc.name}</h4>
                    <p className="text-xs text-zinc-500 mt-1">{loc.city}</p>
                  </div>
                  <span className="text-[10px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-300 px-2 py-1 rounded tracking-wider uppercase">
                    {loc.type}
                  </span>
                </div>
              ))}
              <button className="mt-2 w-full border border-emerald-200 hover:bg-emerald-50 text-emerald-700 py-3 rounded-lg text-sm font-bold transition-all">
                Lihat Semua Lokasi
              </button>
            </div>
          </div>
        </section>

        {/* CURRENT MOVIES */}
        <section id="movies" className="py-8 px-4 scroll-mt-16">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-3xl font-heading font-bold text-emerald-900 border-l-4 border-yellow-500 pl-4">Sedang Tayang</h2>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-8 snap-x scrollbar-hide items-center">
            {CURRENT_MOVIES.map((movie) => (
              <div key={movie.id} className="min-w-[200px] md:min-w-[240px] snap-center group relative overflow-hidden rounded-xl bg-white border border-zinc-200 cursor-pointer shadow-sm hover:shadow-xl transition-shadow">
                <img src={movie.img} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                
                <div className="p-4 bg-white border-t border-zinc-100">
                  <h3 className="text-sm font-bold text-zinc-800 truncate">{movie.title}</h3>
                </div>

                {/* Overlay tetap gelap agar nuansa bioskop & tombol kontras */}
                <div className="absolute inset-0 bg-emerald-950/90 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 backdrop-blur-sm">
                  <span className="text-yellow-400 text-sm font-bold mb-2 tracking-widest">{movie.duration}</span>
                  <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-emerald-950 font-bold py-2.5 rounded-lg text-sm transition-all transform hover:scale-105 shadow-md">
                    Beli Tiket
                  </button>
                  <button className="w-full border border-emerald-200 hover:bg-white hover:text-emerald-900 text-zinc-100 font-bold py-2.5 rounded-lg text-sm transition-all">
                    Lihat Trailer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMING SOON */}
        <section id="coming-soon" className="py-8 px-4 scroll-mt-16">
          <h2 className="text-3xl font-heading font-bold text-emerald-900 mb-6 border-l-4 border-yellow-500 pl-4">Akan Datang</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {COMING_SOON.map((movie) => (
              <div key={movie.id} className="group relative overflow-hidden rounded-xl bg-white border border-zinc-200 cursor-pointer shadow-sm hover:shadow-xl transition-shadow">
                <img src={movie.img} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
                
                <div className="p-4 bg-white border-t border-zinc-100">
                  <h3 className="text-sm font-bold text-zinc-800 truncate">{movie.title}</h3>
                </div>

                <div className="absolute inset-0 bg-emerald-950/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 backdrop-blur-sm">
                  <button className="w-full border border-yellow-500 bg-yellow-500/10 hover:bg-yellow-500 hover:text-emerald-950 text-yellow-400 font-bold py-2.5 rounded-lg text-sm transition-all transform hover:scale-105">
                    Lihat Trailer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOD SECTION (XXI CAFE) */}
        <section id="food" className="py-20 mt-12 relative rounded-2xl overflow-hidden mx-4 md:mx-0 shadow-xl scroll-mt-16 border border-emerald-100">
  
            <img 
              src="/bkg/xxicafe-bkg.png" 
              alt="Background Cafe" 
              className="absolute inset-0 w-full h-full object-cover"
            />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative z-10 flex flex-col items-center text-center px-4">
    
            <img 
              src="/logo/xxi-cafe.png" 
              alt="XXI Cafe Logo" 
              className="h-16 md:h-20 object-contain mb-4 drop-shadow-md" 
            />
    
          <p className="text-emerald-50 text-sm max-w-md mx-auto leading-relaxed">
            Sajian kuliner premium untuk menemani momen sinematik Anda. Jelajahi menu popcorn ikonik hingga sajian hangat kami yang dirancang khusus untuk kenyamanan Anda.
          </p>
    
          <button className="mt-8 bg-white hover:bg-yellow-400 text-emerald-900 font-bold py-3 px-10 rounded-full text-sm transition-all transform hover:scale-105 shadow-lg">
            Lihat Menu Lengkap
          </button>
        </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-950 border-t border-emerald-900 text-white py-12 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center text-center">
          <img src="/logo/Cinema-XXI-logo.svg" alt="Cinema XXI" className="h-12 object-contain mb-6 drop-shadow-lg" />
          <div className="flex gap-4 mb-8">
            <div className="w-12 h-12 rounded-full border border-emerald-800 bg-emerald-900 flex items-center justify-center hover:bg-yellow-500 hover:text-emerald-950 hover:border-yellow-500 cursor-pointer transition-all">IG</div>
            <div className="w-12 h-12 rounded-full border border-emerald-800 bg-emerald-900 flex items-center justify-center hover:bg-yellow-500 hover:text-emerald-950 hover:border-yellow-500 cursor-pointer transition-all">X</div>
            <div className="w-12 h-12 rounded-full border border-emerald-800 bg-emerald-900 flex items-center justify-center hover:bg-yellow-500 hover:text-emerald-950 hover:border-yellow-500 cursor-pointer transition-all">FB</div>
          </div>
          <p className="text-xs text-emerald-400 font-medium tracking-widest uppercase">© 2026 PT Nusantara Sejahtera Raya Tbk.</p>
        </div>
      </footer>

      {/* CSS GLOBAL: Import Font & Hide Scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;700;900&display=swap');
        
        .font-heading { font-family: 'Montserrat', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}