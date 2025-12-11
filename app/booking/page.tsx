"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, User, Phone, CheckCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    wa: "",
    date: "",
    time: "",
    note: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Kirim ke Database
    const { error } = await supabase.from('bookings').insert([{
      customer_name: formData.name,
      whatsapp: formData.wa,
      booking_date: formData.date,
      booking_time: formData.time,
      material_note: formData.note,
      status: 'Pending'
    }]);

    setLoading(false);

    if (error) {
      alert("Gagal booking, coba lagi!");
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md border border-emerald-100"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-800 mb-2">Booking Confirmed!</h1>
          <p className="text-stone-500 mb-8">Terima kasih, {formData.name}. Tim SoulStitch akan menghubungi WA-mu untuk konfirmasi lokasi.</p>
          <Link href="/" className="px-8 py-3 bg-stone-900 text-white rounded-full font-bold hover:bg-emerald-800 transition-all">
            Kembali ke Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex items-center justify-center font-sans">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-stone-100"
      >
        <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors">
                <ArrowLeft size={20} className="text-stone-600"/>
            </Link>
            <div>
                <h1 className="text-2xl font-serif font-bold text-stone-800">Booking Fitting</h1>
                <p className="text-xs text-stone-400 uppercase tracking-widest">Reserve Your Slot</p>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* NAMA */}
            <div className="relative group">
                <User className="absolute left-4 top-4 text-stone-400 group-focus-within:text-emerald-600 transition-colors" size={20}/>
                <input required type="text" placeholder="Nama Lengkap" className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium text-stone-700 placeholder:text-stone-400"
                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
            </div>

            {/* WHATSAPP */}
            <div className="relative group">
                <Phone className="absolute left-4 top-4 text-stone-400 group-focus-within:text-emerald-600 transition-colors" size={20}/>
                <input required type="text" placeholder="Nomor WhatsApp" className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium text-stone-700 placeholder:text-stone-400"
                    value={formData.wa} onChange={(e) => setFormData({...formData, wa: e.target.value})}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* TANGGAL */}
                <div className="relative group">
                    <Calendar className="absolute left-4 top-4 text-stone-400 group-focus-within:text-emerald-600 transition-colors" size={20}/>
                    <input required type="date" className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium text-stone-700"
                        value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                </div>
                {/* JAM */}
                <div className="relative group">
                    <Clock className="absolute left-4 top-4 text-stone-400 group-focus-within:text-emerald-600 transition-colors" size={20}/>
                    <input required type="time" className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium text-stone-700"
                        value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                </div>
            </div>

            {/* CATATAN */}
            <textarea placeholder="Catatan (Misal: Bawa 3 Celana Jeans)" className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium text-stone-700 placeholder:text-stone-400 h-24 resize-none"
                value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})}
            ></textarea>

            <button disabled={loading} type="submit" className="w-full py-4 bg-emerald-800 text-white font-bold rounded-xl hover:bg-emerald-900 transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2 disabled:bg-stone-300">
                {loading ? <Loader2 className="animate-spin"/> : "Confirm Booking"}
            </button>

        </form>
      </motion.div>
    </div>
  );
}