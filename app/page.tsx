"use client";
import Link from "next/link";
import { motion } from "framer-motion"; // Animasi Mahal
import { ArrowRight, Scissors, RefreshCw, Calendar } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-emerald-200">
      
      {/* 1. NAVBAR (Transparent & Classy) */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center backdrop-blur-md bg-stone-50/70 border-b border-stone-200/50">
        <h1 className="text-2xl font-serif font-bold tracking-tighter text-stone-900">SoulStitch.</h1>
        <div className="hidden md:flex gap-8 text-sm font-medium text-stone-500">
          <Link href="#" className="hover:text-emerald-700 transition-colors">How it Works</Link>
          <Link href="#" className="hover:text-emerald-700 transition-colors">Showcase</Link>
          <Link href="#" className="hover:text-emerald-700 transition-colors">Pricing</Link>
        </div>
        <Link href="#calculator" className="px-6 py-2 bg-stone-900 text-stone-50 rounded-full text-sm font-medium hover:bg-emerald-800 transition-all">
          Start Upcycling
        </Link>
      </nav>

      {/* 2. HERO SECTION (Full Screen Image) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Aesthetic */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
                alt="Fashion Background" 
                className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 to-stone-900/10" />
        </div>

        {/* Content Tengah */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
            <motion.div 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8 }}
            >
                <span className="px-4 py-1.5 border border-white/30 rounded-full text-white text-xs tracking-widest uppercase mb-6 inline-block backdrop-blur-sm">
                    Sustainable Fashion Revolution
                </span>
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
                    Don't Trash It. <br/> <span className="italic text-emerald-300">Re-Stitch It.</span>
                </h1>
                <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
                    Ubah baju bekasmu menjadi *masterpiece* baru. Hemat uang, selamatkan bumi, dan tampil beda dalam satu langkah.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <Link href="/calculator" className="px-8 py-4 bg-emerald-700 text-white rounded-full text-lg font-medium hover:bg-emerald-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-emerald-500/30">
                        <Scissors size={20}/> Hitung Biaya Jahit
                    </Link>
                    <Link href="/booking" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-lg font-medium hover:bg-white hover:text-stone-900 transition-all flex items-center gap-2">
                        <Calendar size={20}/> Booking Fitting
                    </Link>
                </div>
            </motion.div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION (Kenapa Harus SoulStitch?) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <FeatureCard 
                icon={<RefreshCw size={32}/>} 
                title="Circular Economy" 
                desc="Setiap helai benang diperhitungkan. Kami mengurangi limbah tekstil dengan desain kreatif."
            />
            <FeatureCard 
                icon={<Scissors size={32}/>} 
                title="Handmade Quality" 
                desc="Dijahit oleh pengrajin lokal Makassar dengan standar butik, bukan konveksi massal."
            />
            <FeatureCard 
                icon={<ArrowRight size={32}/>} 
                title="Transparent Pricing" 
                desc="Cek harga di awal lewat Kalkulator Upcycle kami. Tidak ada biaya siluman."
            />
        </div>
      </section>

    </main>
  );
}

function FeatureCard({ icon, title, desc }: any) {
    return (
        <div className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center text-emerald-800 mb-6 group-hover:bg-emerald-800 group-hover:text-white transition-all duration-300 shadow-sm">
                {icon}
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-800 mb-3">{title}</h3>
            <p className="text-stone-500 leading-relaxed">{desc}</p>
        </div>
    )
}