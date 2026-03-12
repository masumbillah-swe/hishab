"use client";
import { useState, useEffect } from "react";
import { 
  Wallet, ArrowUpCircle, ArrowDownCircle, Plus, Trash2, Search, Target, 
  Sparkles, User, Calendar, Zap, LogOut, Lock, CheckCircle2
} from "lucide-react";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

export default function MultiUserWallet() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [form, setForm] = useState({ title: "", amount: "", type: "expense" as const, category: "খাবার" });
  const [search, setSearch] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // ১. ইউজার চেক এবং ডাটা লোড
  useEffect(() => {
    const loggedUser = localStorage.getItem("current_session_user");
    if (loggedUser) {
      setIsLoggedIn(true);
      setCurrentUser(loggedUser);
      const savedData = localStorage.getItem(`wallet_data_${loggedUser}`);
      if (savedData) setTransactions(JSON.parse(savedData));
    }
    setIsLoaded(true);
  }, []);

  // ২. ডাটা অটো-সেভ (ইউজার ভিত্তিক)
  useEffect(() => {
    if (isLoggedIn && isLoaded) {
      localStorage.setItem(`wallet_data_${currentUser}`, JSON.stringify(transactions));
    }
  }, [transactions, currentUser, isLoggedIn, isLoaded]);

  // লগইন ফাংশন
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser.trim()) {
      localStorage.setItem("current_session_user", currentUser);
      const savedData = localStorage.getItem(`wallet_data_${currentUser}`);
      setTransactions(savedData ? JSON.parse(savedData) : []);
      setIsLoggedIn(true);
    }
  };

  // লগআউট ফাংশন
  const handleLogout = () => {
    localStorage.removeItem("current_session_user");
    setIsLoggedIn(false);
    setCurrentUser("");
    setTransactions([]);
  };

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    const newEntry: Transaction = {
      id: Date.now(),
      title: form.title,
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category,
      date: new Date().toLocaleDateString('bn-BD')
    };
    setTransactions([newEntry, ...transactions]);
    setForm({ title: "", amount: "", type: "expense", category: "খাবার" });
  };

  if (!isLoaded) return null;

  // --- লগইন স্ক্রিন ---
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <style>{`* { font-family: 'Hind Siliguri', sans-serif !important; }`}</style>
        <div className="max-w-md w-full bg-white p-10 rounded-[50px] shadow-2xl border border-slate-100 text-center">
          <div className="bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-blue-100">
            <Lock size={40} />
          </div>
          <h1 className="text-3xl font-black italic mb-2 tracking-tighter">HISHAB<span className="text-blue-600">AI</span></h1>
          <p className="text-slate-400 font-bold text-sm mb-10 uppercase tracking-widest">আপনার অ্যাকাউন্ট খুলুন</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20}/>
              <input 
                required
                value={currentUser}
                onChange={(e) => setCurrentUser(e.target.value)}
                placeholder="আপনার নাম লিখুন..." 
                className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl py-5 pl-14 pr-6 font-bold outline-none transition-all"
              />
            </div>
            <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl active:scale-95">
              শুরু করুন
            </button>
          </form>
          <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">© ২০২৬ মাসুম ওয়ালেট • নিরাপদ ও ব্যক্তিগত</p>
        </div>
      </main>
    );
  }

  // --- মেইন ড্যাশবোর্ড ---
  return (
    <main className="min-h-screen bg-[#FDFCF6] text-slate-900 pb-20">
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`* { font-family: 'Hind Siliguri', sans-serif !important; }`}</style>

      <div className="max-w-7xl mx-auto px-6 pt-10">
        
        {/* টপ বার */}
        <nav className="flex justify-between items-center mb-12 bg-white p-6 rounded-[35px] shadow-sm border border-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white"><Zap size={20} fill="currentColor"/></div>
            <h1 className="text-xl font-black italic tracking-tighter">HISHAB<span className="text-blue-600">AI</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-400 uppercase leading-none">ইউজার</p>
              <p className="font-bold text-sm text-blue-600">{currentUser}</p>
            </div>
            <button onClick={handleLogout} className="bg-red-50 text-red-600 p-3 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
              <LogOut size={20}/>
            </button>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* বাম পাশে: ইনপুট */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#0F172A] p-10 rounded-[55px] text-white shadow-2xl relative overflow-hidden group">
               <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2 italic">মোট জমানো টাকা</p>
               <h2 className="text-5xl font-black italic tracking-tighter text-blue-400">
                  ৳ {(transactions.filter(t => t.type === 'income').reduce((a, c) => a + c.amount, 0) - transactions.filter(t => t.type === 'expense').reduce((a, c) => a + c.amount, 0)).toLocaleString()}
               </h2>
               <Sparkles className="absolute right-[-20px] top-[-20px] opacity-10" size={120} />
            </div>

            <div className="bg-white p-10 rounded-[50px] shadow-xl border border-slate-50">
               <h3 className="text-xl font-bold mb-8 flex items-center gap-2 underline decoration-blue-500 decoration-4 underline-offset-8">নতুন হিসাব</h3>
               <form onSubmit={addTransaction} className="space-y-6">
                  <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="বিবরণ" className="w-full bg-slate-50 rounded-2xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  <input value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} type="number" placeholder="৳ পরিমাণ" className="w-full bg-slate-50 rounded-2xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  <div className="grid grid-cols-2 gap-4">
                    <select value={form.type} onChange={e => setForm({...form, type: e.target.value as any})} className="bg-slate-50 rounded-2xl p-4 font-bold text-xs outline-none">
                        <option value="expense">ব্যয় (-)</option>
                        <option value="income">আয় (+)</option>
                    </select>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="bg-slate-50 rounded-2xl p-4 font-bold text-xs outline-none">
                        <option value="খাবার">খাবার</option>
                        <option value="যাতায়াত">যাতায়াত</option>
                        <option value="বনমায়া">বনমায়া</option>
                        <option value="অন্যান্য">অন্যান্য</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[30px] font-black uppercase tracking-widest shadow-xl hover:bg-blue-600 transition-all active:scale-95 text-xs">সেভ করুন</button>
               </form>
            </div>
          </div>

          {/* ডান পাশে: হিস্ট্রি */}
          <div className="lg:col-span-8">
            <div className="bg-white p-12 rounded-[65px] shadow-sm border border-slate-100 min-h-[700px]">
               <div className="flex justify-between items-center mb-12">
                  <h3 className="text-2xl font-black italic border-l-8 border-blue-600 pl-6">লেনদেন লগ</h3>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16}/>
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="খুঁজুন..." className="bg-slate-50 rounded-full py-2.5 pl-10 pr-4 text-xs font-bold outline-none focus:ring-2 ring-blue-100 w-40 sm:w-60" />
                  </div>
               </div>

               <div className="space-y-5">
                  {transactions.filter(t => t.title.includes(search)).map(t => (
                     <div key={t.id} className="flex justify-between items-center p-8 bg-slate-50/50 rounded-[40px] hover:bg-white hover:shadow-xl transition-all duration-500 group border border-transparent hover:border-blue-50">
                        <div className="flex items-center gap-6">
                           <div className={`p-5 rounded-3xl ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {t.type === 'income' ? <ArrowUpCircle size={28}/> : <ArrowDownCircle size={28}/>}
                           </div>
                           <div>
                              <p className="font-black text-slate-800 text-xl tracking-tight leading-none mb-2">{t.title}</p>
                              <p className="text-[11px] font-bold text-slate-400 uppercase">{t.category} • {t.date}</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-8">
                           <span className={`text-2xl font-black italic ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                              {t.type === 'income' ? '+' : '-'} ৳{t.amount.toLocaleString()}
                           </span>
                           <button onClick={() => setTransactions(transactions.filter(i => i.id !== t.id))} className="text-slate-200 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100 scale-125">
                              <Trash2 size={22} />
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          </div>

        </div>
      </div>
      <footer className="mt-20 text-center pb-10">
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-300 italic">ডিজাইন ও ডেভেলপ করেছেন মাসুম</p>
      </footer>
    </main>
  );
}