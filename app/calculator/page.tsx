"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Loader2, Scissors } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function CalculatorPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [styles, setStyles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Input User
  const [selectedMat, setSelectedMat] = useState<number>(0);
  const [selectedStyle, setSelectedStyle] = useState<number>(0);
  const [price, setPrice] = useState(0);
  const [days, setDays] = useState(0);

  // 1. AMBIL DATA DARI SUPABASE
  useEffect(() => {
    async function fetchData() {
      const { data: matData } = await supabase.from('materials').select('*');
      const { data: styleData } = await supabase.from('styles').select('*');
      
      if (matData) setMaterials(matData);
      if (styleData) setStyles(styleData);
      setLoading(false);
    }
    fetchData();
  }, []);

  // 2. RUMUS HITUNG HARGA
  const calculate = () => {
    const mat = materials.find(m => m.id === Number(selectedMat));
    const style = styles.find(s => s.id === Number(selectedStyle));

    if (mat && style) {
      // Rumus: Harga Bahan Dasar x Multiplier Gaya
      const finalPrice = mat.base_price * style.multiplier;
      setPrice(finalPrice);
      setDays(style.estimated_days);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center font-sans">
      
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-stone-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <Link href="/" className="p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors">
                <ArrowLeft size={20} className="text-stone-600"/>
            </Link>
            <h1 className="text-xl font-serif font-bold text-stone-800">Upcycle Calculator</h1>
            <Scissors size={20} className="text-emerald-600"/>
        </div>

        {loading ? (
            <div className="text-center py-10 text-stone-400 flex flex-col items-center gap-2">
                <Loader2 className="animate-spin"/> Mengambil Data Kain...
            </div>
        ) : (
            <div className="space-y-6">
                
                {/* PILIH BAHAN */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">1. Bahan Baju Bekasmu</label>
                    <select 
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-stone-700 appearance-none"
                        onChange={(e) => setSelectedMat(Number(e.target.value))}
                    >
                        <option value={0}>-- Pilih Bahan --</option>
                        {materials.map((m) => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                    </select>
                </div>

                {/* PILIH GAYA */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">2. Mau Diubah Jadi Apa?</label>
                    <select 
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-stone-700 appearance-none"
                        onChange={(e) => setSelectedStyle(Number(e.target.value))}
                    >
                        <option value={0}>-- Pilih Model --</option>
                        {styles.map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                    </select>
                </div>

                {/* TOMBOL HITUNG */}
                <button 
                    onClick={calculate}
                    disabled={selectedMat === 0 || selectedStyle === 0}
                    className="w-full py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all disabled:bg-stone-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    <Calculator size={18}/> Hitung Estimasi
                </button>

                {/* HASIL */}
                {price > 0 && (
                    <div className="mt-6 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center animate-in fade-in slide-in-from-bottom-4">
                        <p className="text-sm text-emerald-600 font-medium mb-1">Estimasi Biaya Upcycle</p>
                        <h2 className="text-4xl font-serif font-bold text-emerald-800 mb-2">
                            Rp {price.toLocaleString('id-ID')}
                        </h2>
                        <div className="inline-block px-4 py-1 bg-white rounded-full text-xs font-bold text-emerald-600 border border-emerald-200 shadow-sm">
                            Waktu Pengerjaan: {days} Hari
                        </div>
                        <div className="mt-4 pt-4 border-t border-emerald-200/50">
                            <Link href="/booking" className="text-sm font-bold text-stone-700 hover:text-emerald-700 hover:underline">
                                Lanjut Booking Jadwal &rarr;
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        )}
      </div>
    </div>
  );
}