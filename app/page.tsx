"use client";
import { useState, useEffect } from "react";
import { 
  Wallet, ArrowUpCircle, ArrowDownCircle, Plus, Trash2, Search, Target, 
  Download, Sparkles, User, Calendar, PieChart, TrendingUp, 
  Zap, Bell, CheckCircle2, ChevronRight, Share2, Info
} from "lucide-react";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

export default function MasumWalletUserFriendly() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [form, setForm] = useState({ title: "", amount: "", type: "expense" as const, category: "খাবার" });
  const [userName, setUserName] = useState("মাসুম");
  const [search, setSearch] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("masum_wallet_v7");
    const savedName = localStorage.getItem("masum_user_v7");
    if (saved) setTransactions(JSON.parse(saved));
    if (savedName) setUserName(savedName);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("masum_wallet_v7", JSON.stringify(transactions));
      localStorage.setItem("masum_user_v7", userName);
    }
  }, [transactions, userName, isLoaded]);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    const newEntry: Transaction = {
      id: Date.now(),
      title: form.title,
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category,
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' })
    };
    setTransactions([newEntry, ...transactions]);
    setForm({ title: "", amount: "", type: "expense", category: "খাবার" });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const filteredTransactions = transactions.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-[#FDFCF6] text-slate-900 pb-20 selection:bg-blue-100">
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`* { font-family: 'Hind Siliguri', sans-serif !important; }`}</style>

      {/* --- ইউজার ফ্রেন্ডলি টোস্ট (Notification) --- */}
      {showToast && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 size={20} className="text-green-400"/>
          <p className="font-bold text-sm tracking-tight">সফলভাবে সেভ করা হয়েছে!</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 pt-12">
        
        {/* --- ইউজার ফ্রেন্ডলি হেডার --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div>
            <h1 className="text-5xl font-black italic tracking-tighter leading-none mb-3">MASUM<span className="text-blue-600">WALLET</span></h1>
            <div className="flex items-center gap-4 bg-white px-5 py-2 rounded-2xl shadow-sm border border-slate-100">
                <User size={16} className="text-blue-600"/>
                <input value={userName} onChange={(e) => setUserName(e.target.value)} className="bg-transparent border-none outline-none font-black text-sm w-32" />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20}/>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="লেনদেন খুঁজুন..." className="bg-white border-2 border-slate-50 rounded-[25px] py-4 pl-14 pr-6 shadow-sm outline-none focus:border-blue-500 transition-all font-bold w-full md:w-80" />
             </div>
             <button className="bg-white p-4 rounded-[22px] border border-slate-100 text-slate-400 hover:text-blue-600 transition-all shadow-sm">
                <Share2 size={22}/>
             </button>
          </div>
        </div>

        {/* --- স্মার্ট ড্যাশবোর্ড --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* বাম পাশে: ফিন্যান্সিয়াল সামারি */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#111827] p-10 rounded-[55px] text-white shadow-2xl relative overflow-hidden group">
               <div className="relative z-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-2 italic">আপনার বর্তমান জমানো টাকা</p>
                  <h2 className="text-6xl font-black italic tracking-tighter text-blue-400">৳ {balance.toLocaleString()}</h2>
                  
                  <div className="mt-12 flex gap-4">
                     <div className="bg-white/5 p-4 rounded-[30px] border border-white/10 flex-1">
                        <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">ইনকাম</p>
                        <p className="text-green-400 font-black text-lg">৳{totalIncome.toLocaleString()}</p>
                     </div>
                     <div className="bg-white/5 p-4 rounded-[30px] border border-white/10 flex-1">
                        <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">ব্যয়</p>
                        <p className="text-red-400 font-black text-lg">৳{totalExpense.toLocaleString()}</p>
                     </div>
                  </div>
               </div>
               <Sparkles className="absolute right-[-20px] top-[-20px] opacity-10 text-white" size={150} />
            </div>

            {/* ইউজার ফ্রেন্ডলি ফর্ম */}
            <div className="bg-white p-10 rounded-[55px] shadow-xl border border-slate-50">
               <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl text-white"><Plus size={20}/></div>
                  নতুন লেনদেন
               </h3>
               <form onSubmit={addTransaction} className="space-y-6">
                  <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="বিবরণ (উদা: নাস্তা, বেতন)" className="w-full bg-slate-50 rounded-3xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  <input value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} type="number" placeholder="টাকার পরিমাণ লিখুন" className="w-full bg-slate-50 rounded-3xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  <div className="grid grid-cols-2 gap-4">
                     <select value={form.type} onChange={e => setForm({...form, type: e.target.value as any})} className="bg-slate-50 rounded-2xl p-4 font-bold text-xs outline-none cursor-pointer">
                        <option value="expense">ব্যয় (-)</option>
                        <option value="income">আয় (+)</option>
                     </select>
                     <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="bg-slate-50 rounded-2xl p-4 font-bold text-xs outline-none cursor-pointer">
                        <option value="খাবার">খাবার</option>
                        <option value="যাতায়াত">যাতায়াত</option>
                        <option value="বনমায়া">বনমায়া</option>
                        <option value="অন্যান্য">অন্যান্য</option>
                     </select>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[35px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-blue-600 transition-all active:scale-95 text-xs">
                     হিসাব সেভ করুন
                  </button>
               </form>
            </div>
          </div>

          {/* ডান পাশে: হিস্ট্রি লগ */}
          <div className="lg:col-span-8">
            <div className="bg-white p-12 rounded-[65px] border border-slate-100 min-h-[700px]">
               <div className="flex justify-between items-center mb-12">
                  <h3 className="text-2xl font-black italic border-l-8 border-blue-600 pl-6 uppercase tracking-tighter">লেনদেন ইতিহাস</h3>
                  <div className="bg-slate-50 px-5 py-2.5 rounded-full text-[11px] font-black text-slate-400 uppercase tracking-widest">
                    মোট {filteredTransactions.length} টি রেকর্ড
                  </div>
               </div>

               <div className="space-y-6">
                  {filteredTransactions.map(t => (
                     <div key={t.id} className="flex justify-between items-center p-8 bg-slate-50/50 rounded-[45px] hover:bg-white hover:shadow-2xl hover:shadow-blue-50 transition-all duration-500 group border border-transparent hover:border-blue-100">
                        <div className="flex items-center gap-6">
                           <div className={`p-5 rounded-3xl ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {t.type === 'income' ? <ArrowUpCircle size={32}/> : <ArrowDownCircle size={32}/>}
                           </div>
                           <div>
                              <p className="font-black text-slate-800 text-2xl tracking-tight leading-none mb-3">{t.title}</p>
                              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                                 <span className="bg-white px-3 py-1.5 rounded-xl shadow-sm">{t.category}</span>
                                 <span>•</span>
                                 <span className="flex items-center gap-1.5"><Calendar size={14}/> {t.date}</span>
                              </div>
                           </div>
                        </div>
                        <div className="flex items-center gap-10">
                           <span className={`text-3xl font-black italic tracking-tighter ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                              {t.type === 'income' ? '+' : '-'} ৳{t.amount.toLocaleString()}
                           </span>
                           <button onClick={() => setTransactions(transactions.filter(i => i.id !== t.id))} className="text-slate-200 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100 scale-150 p-2">
                              <Trash2 size={24} />
                           </button>
                        </div>
                     </div>
                  ))}
                  {filteredTransactions.length === 0 && (
                     <div className="text-center py-32 opacity-20 italic">
                        <p className="text-2xl font-black mb-4">কোনো হিসাব পাওয়া যায়নি মাসুম!</p>
                        <Info size={40} className="mx-auto"/>
                     </div>
                  )}
               </div>
            </div>
          </div>

        </div>
      </div>

      {/* --- ইউজার ফ্রেন্ডলি ফুটার --- */}
      <footer className="mt-20 text-center pb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-300">ডিজাইন ও ডেভেলপ করেছেন</p>
          <p className="text-xl font-black italic text-slate-900 uppercase underline decoration-blue-500 decoration-8 underline-offset-8 mt-2">{userName}</p>
      </footer>
    </main>
  );
}