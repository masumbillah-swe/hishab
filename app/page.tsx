"use client";
import { useState, useEffect } from "react";
import { 
  Wallet, ArrowUpCircle, ArrowDownCircle, Plus, Trash2, Search, Target, 
  Download, Sparkles, User, Calendar, PieChart, TrendingUp, 
  Zap, Bell, Activity, Tag, Clock 
} from "lucide-react";

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

export default function HishabAIUltraBangla() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [form, setForm] = useState({ title: "", amount: "", type: "expense" as const, category: "খাবার" });
  const [userName, setUserName] = useState("মাসুম");
  const [budget, setBudget] = useState(15000);
  const [search, setSearch] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("hishab_ultra_bn_v6");
    const savedName = localStorage.getItem("hishab_user_bn_v6");
    if (saved) setTransactions(JSON.parse(saved));
    if (savedName) setUserName(savedName);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("hishab_ultra_bn_v6", JSON.stringify(transactions));
      localStorage.setItem("hishab_user_bn_v6", userName);
    }
  }, [transactions, userName, isLoaded]);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;
  const budgetProgress = Math.min((totalExpense / budget) * 100, 100);

  const filteredTransactions = transactions.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    const newEntry: Transaction = {
      id: Date.now(),
      title: form.title,
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category,
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    setTransactions([newEntry, ...transactions]);
    setForm({ title: "", amount: "", type: "expense", category: "খাবার" });
  };

  const getAIGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "সুপ্রভাত, " + userName + "!";
    if (hour < 18) return "শুভ অপরাহ্ণ, " + userName + "!";
    return "শুভ রাত্রি, " + userName + "!";
  };

  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20 selection:bg-blue-100">
      <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`* { font-family: 'Hind Siliguri', sans-serif !important; }`}</style>

      {/* --- নেভিগেশন বার --- */}
      <nav className="sticky top-4 z-50 max-w-6xl mx-auto px-4">
        <div className="bg-white/90 backdrop-blur-xl border border-white/40 p-5 rounded-[35px] shadow-lg flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-100">
              <Zap size={22} fill="white"/>
            </div>
            <h1 className="text-2xl font-black italic tracking-tighter uppercase">HISHAB<span className="text-blue-600">AI</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-6 font-bold text-sm text-slate-500 uppercase tracking-widest">
             <span className="text-blue-600 cursor-pointer">ড্যাশবোর্ড</span>
             <span className="hover:text-blue-600 cursor-pointer transition-all">অ্যানালিটিক্স</span>
             <span className="hover:text-blue-600 cursor-pointer transition-all">রিপোর্ট</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="bg-slate-100 p-2.5 rounded-full text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer">
                <Bell size={20}/>
             </div>
             <div className="h-8 w-[1px] bg-slate-200"></div>
             <p className="font-bold text-sm hidden sm:block">{userName}</p>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        
        {/* --- সম্ভাষণ ও সার্চ --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <p className="text-slate-400 font-bold text-sm mb-2 uppercase tracking-widest flex items-center gap-2">
                <Clock size={14}/> {getAIGreeting()}
            </p>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">আজকের খরচপাতির কী অবস্থা? 💸</h2>
          </div>
          <div className="w-full md:w-[400px] relative group">
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={22}/>
             <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="হিসাব খুঁজুন (নাম বা ক্যাটাগরি)..." className="w-full bg-white border border-slate-200 rounded-[30px] py-5 pl-16 pr-8 shadow-sm outline-none focus:ring-4 ring-blue-50 transition-all font-bold text-md"/>
          </div>
        </div>

        {/* --- মেইন গ্রিড --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* বাম কলাম: স্ট্যাটাস ও ইনপুট */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* সঞ্চয় কার্ড */}
            <div className="bg-[#0F172A] p-10 rounded-[50px] shadow-2xl relative overflow-hidden group">
               <div className="relative z-10 text-white">
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2 text-blue-100">বর্তমান নেট সঞ্চয়</p>
                      <h2 className="text-5xl font-black italic tracking-tighter">৳ {balance.toLocaleString()}</h2>
                    </div>
                    <Activity className="text-blue-400 animate-pulse" size={32}/>
                  </div>
                  
                  <div className="space-y-4 bg-white/5 p-8 rounded-[35px] backdrop-blur-md border border-white/10">
                     <div className="flex justify-between items-end text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        <span>মাসিক বাজেট খরচ</span>
                        <span className="text-white">{budgetProgress.toFixed(0)}% শেষ</span>
                     </div>
                     <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                        <div style={{width: `${budgetProgress}%`}} className={`h-full transition-all duration-1000 ${budgetProgress > 85 ? 'bg-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.5)]'}`}></div>
                     </div>
                  </div>
               </div>
               <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-blue-600 opacity-20 rounded-full blur-[100px]"></div>
            </div>

            {/* AI বিশ্লেষণ */}
            <div className="bg-white p-8 rounded-[45px] border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="flex items-center gap-2 mb-6 text-blue-600 font-black text-xs uppercase tracking-widest">
                    <Sparkles size={16} fill="#2563EB" className="opacity-20"/>
                    এআই অ্যানালাইটিকস
                </div>
                <div className="space-y-4">
                   <div className="p-5 bg-blue-50/50 rounded-3xl">
                      <p className="text-sm font-bold text-blue-900 leading-relaxed italic">
                        {balance < 0 ? "মাসুম, সঞ্চয় ঋণাত্মক হয়ে গেছে! অপ্রয়োজনীয় খরচ এখনই বন্ধ করা উচিত।" : 
                         budgetProgress > 80 ? "সাবধান! আপনি বাজেটের একদম শেষ সীমানায় চলে এসেছেন।" : 
                         "চমৎকার! আপনার সঞ্চয় এবং খরচ একদম নিয়ন্ত্রণে আছে।"}
                      </p>
                   </div>
                   <div className="flex items-center gap-3 ml-4">
                        <TrendingUp size={16} className="text-blue-500"/>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">সেভিংস স্ট্যাটাস: হেলদি</p>
                   </div>
                </div>
            </div>

            {/* ইনপুট ফর্ম */}
            <div className="bg-white p-10 rounded-[55px] shadow-xl border border-blue-50">
               <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl text-white"><Plus size={20}/></div>
                  নতুন হিসাব
               </h3>
               <form onSubmit={addTransaction} className="space-y-6">
                  <div className="space-y-2 group">
                     <p className="text-[10px] font-black text-slate-400 uppercase ml-4 tracking-[0.2em] group-focus-within:text-blue-500 transition-colors">বিবরণ</p>
                     <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="উদা: ডিনার খরচ" className="w-full bg-slate-50 rounded-3xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  </div>
                  <div className="space-y-2 group">
                     <p className="text-[10px] font-black text-slate-400 uppercase ml-4 tracking-[0.2em] group-focus-within:text-blue-500 transition-colors">টাকার পরিমাণ (৳)</p>
                     <input value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} type="number" placeholder="৳ পরিমাণ লিখুন" className="w-full bg-slate-50 rounded-3xl p-5 font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all text-sm"/>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <select value={form.type} onChange={e => setForm({...form, type: e.target.value as any})} className="bg-slate-50 rounded-2xl p-5 font-bold text-xs outline-none cursor-pointer hover:bg-slate-100 transition-colors">
                        <option value="expense">ব্যয় (-)</option>
                        <option value="income">আয় (+)</option>
                     </select>
                     <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="bg-slate-50 rounded-2xl p-5 font-bold text-xs outline-none cursor-pointer hover:bg-slate-100 transition-colors">
                        <option value="খাবার">🍔 খাবার</option>
                        <option value="যাতায়াত">🚌 যাতায়াত</option>
                        <option value="বনমায়া">🍩 বনমায়া</option>
                        <option value="শিক্ষা">📚 শিক্ষা</option>
                        <option value="অন্যান্য">✨ অন্যান্য</option>
                     </select>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-blue-600 transition-all active:scale-95 text-[10px]">
                     হিসাবটি সেভ করুন
                  </button>
               </form>
            </div>
          </div>

          {/* ডান কলাম: হিস্ট্রি ও সামারি */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* কুইক কার্ডস */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[50px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-green-200 transition-all">
                    <div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">মোট আয়</p>
                        <h4 className="text-3xl font-black text-green-600 italic tracking-tighter leading-none">৳ {totalIncome.toLocaleString()}</h4>
                    </div>
                    <div className="bg-green-50 p-5 rounded-3xl text-green-500 group-hover:scale-110 transition-transform">
                        <ArrowUpCircle size={35} strokeWidth={2.5}/>
                    </div>
                </div>
                <div className="bg-white p-10 rounded-[50px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-red-200 transition-all">
                    <div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">মোট ব্যয়</p>
                        <h4 className="text-3xl font-black text-red-600 italic tracking-tighter leading-none">৳ {totalExpense.toLocaleString()}</h4>
                    </div>
                    <div className="bg-red-50 p-5 rounded-3xl text-red-500 group-hover:scale-110 transition-transform">
                        <ArrowDownCircle size={35} strokeWidth={2.5}/>
                    </div>
                </div>
            </div>

            {/* ট্রানজ্যাকশন লিস্ট */}
            <div className="bg-white p-12 rounded-[65px] shadow-sm border border-slate-100 min-h-[800px] relative overflow-hidden">
               <div className="flex justify-between items-center mb-16">
                  <h3 className="text-2xl font-black italic border-l-[10px] border-blue-600 pl-6 uppercase tracking-tighter">লেনদেন ইতিহাস</h3>
                  <div className="flex items-center gap-4">
                     <button onClick={() => window.print()} className="bg-slate-50 p-3.5 rounded-2xl text-slate-400 hover:text-blue-600 transition-all shadow-sm">
                        <Download size={22}/>
                     </button>
                     <div className="text-[11px] font-black bg-blue-50 text-blue-600 px-5 py-2.5 rounded-full uppercase tracking-widest">
                        {filteredTransactions.length} টি রেকর্ড
                     </div>
                  </div>
               </div>

               <div className="space-y-6">
                  {filteredTransactions.map(t => (
                     <div key={t.id} className="flex justify-between items-center p-10 bg-slate-50/50 rounded-[45px] hover:bg-white hover:shadow-2xl hover:shadow-blue-50/50 transition-all duration-500 group border border-transparent hover:border-blue-100">
                        <div className="flex items-center gap-8">
                           <div className={`p-6 rounded-[28px] ${t.type === 'income' ? 'bg-green-100 text-green-600 shadow-lg shadow-green-50/50' : 'bg-red-100 text-red-600 shadow-lg shadow-red-50/50'}`}>
                              {t.type === 'income' ? <ArrowUpCircle size={32}/> : <ArrowDownCircle size={32}/>}
                           </div>
                           <div>
                              <p className="font-black text-slate-800 text-2xl tracking-tight leading-none mb-3">{t.title}</p>
                              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">
                                 <span className="bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-1.5"><Tag size={12}/> {t.category}</span>
                                 <span>•</span>
                                 <span className="flex items-center gap-1.5"><Calendar size={12}/> {t.date}</span>
                              </div>
                           </div>
                        </div>
                        <div className="flex items-center gap-10">
                           <span className={`text-3xl font-black italic tracking-tighter leading-none ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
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
                        <Search size={80} className="mx-auto mb-6 opacity-10"/>
                        <p className="text-2xl font-black">এখনো কোনো হিসাব পাওয়া যায়নি!</p>
                     </div>
                  )}
               </div>
            </div>
          </div>
        </div>

        {/* --- ফুটার --- */}
        <footer className="mt-32 text-center pb-20">
            <div className="flex flex-col items-center gap-6">
               <div className="w-16 h-1 bg-blue-600 rounded-full mb-4 opacity-30"></div>
               <p className="text-[12px] font-black uppercase tracking-[1em] text-slate-300">ইন্টেলিজেন্ট হিসাব ইঞ্জিন</p>
               <div className="flex items-center gap-3 bg-white px-10 py-5 rounded-full shadow-sm border border-slate-100">
                  <p className="text-sm font-bold text-slate-400 italic">তৈরি করেছেন</p>
                  <p className="text-xl font-black italic tracking-[0.2em] text-slate-900 uppercase underline decoration-blue-500 decoration-8 underline-offset-8 decoration-skip-ink">{userName}</p>
               </div>
            </div>
        </footer>

      </div>
    </main>
  );
}