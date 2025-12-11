"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2, Lock, Calendar, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

const ADMIN_PIN = "202525"; // PIN-nya Tiara

export default function AdminPage() {
  const [isAuth, setIsAuth] = useState(false);
  const [pin, setPin] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // LOGIN ADMIN
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsAuth(true);
      fetchBookings();
    } else {
      alert("PIN SALAH! Jangan coba-coba!");
      setPin("");
    }
  };

  // AMBIL DATA
  const fetchBookings = async () => {
    setLoading(true);
    const { data } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
    if (data) setBookings(data);
    setLoading(false);
  };

  // UBAH STATUS (DEMO EFFECT)
  const markAsDone = async (id: number) => {
    await supabase.from('bookings').update({ status: 'Confirmed' }).eq('id', id);
    fetchBookings(); // Refresh otomatis
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl w-full max-w-sm text-center">
            <Lock className="w-12 h-12 text-stone-900 mx-auto mb-4"/>
            <h1 className="text-xl font-bold text-stone-800 mb-6">SoulStitch Admin</h1>
            <input type="password" placeholder="Enter PIN" className="w-full p-3 text-center text-2xl tracking-widest border-2 border-stone-200 rounded-xl focus:border-emerald-600 outline-none mb-4"
                value={pin} onChange={(e) => setPin(e.target.value)} autoFocus maxLength={6}
            />
            <button type="submit" className="w-full py-3 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800">UNLOCK</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-serif font-bold text-stone-900">Incoming Bookings</h1>
                <p className="text-stone-500">Real-time data from SoulStitch App</p>
            </div>
            <button onClick={fetchBookings} className="p-2 bg-white border rounded-lg hover:bg-stone-100"><Loader2 size={20} className={loading ? "animate-spin" : ""}/></button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-stone-100 text-stone-500 text-xs uppercase font-bold tracking-wider border-b border-stone-200">
                    <tr>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Jadwal</th>
                        <th className="p-4">Notes</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                    {bookings.map((item) => (
                        <tr key={item.id} className="hover:bg-stone-50 transition-colors">
                            <td className="p-4">
                                <div className="font-bold text-stone-800">{item.customer_name}</div>
                                <div className="text-xs text-stone-400 flex items-center gap-1 mt-1"><MessageCircle size={10}/> {item.whatsapp}</div>
                            </td>
                            <td className="p-4">
                                <div className="flex items-center gap-2 text-stone-600 font-medium">
                                    <Calendar size={14} className="text-emerald-600"/> 
                                    {item.booking_date} <span className="text-stone-300">|</span> {item.booking_time}
                                </div>
                            </td>
                            <td className="p-4 text-sm text-stone-500 italic">"{item.material_note}"</td>
                            <td className="p-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {item.status}
                                </span>
                            </td>
                            <td className="p-4 text-right">
                                {item.status === 'Pending' && (
                                    <button onClick={() => markAsDone(item.id)} className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded-lg hover:bg-emerald-600 transition-all">
                                        Approve
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                    {bookings.length === 0 && (
                        <tr><td colSpan={5} className="p-8 text-center text-stone-400">Belum ada booking masuk.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}