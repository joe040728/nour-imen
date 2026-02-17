
import React from 'react';

interface HomeProps {
  onStart: () => void;
  t: any;
  points: number;
  nickname: string;
}

const Home: React.FC<HomeProps> = ({ onStart, t, points, nickname }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-gold/30 rounded-full border-dashed animate-[spin_10s_linear_infinite] rotate-45"></div>
          <div className="absolute inset-4 border border-primary/20 rounded-full"></div>
          <div className="relative z-20 flex flex-col items-center">
            <span className="material-icons text-8xl text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">menu_book</span>
            <div className="absolute -top-4 w-12 h-12 bg-primary rounded-full glow-effect flex items-center justify-center">
              <span className="material-icons text-background-dark">science</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-10">
        <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full border border-gold/20 mb-4 animate-in fade-in zoom-in duration-700">
           <span className="material-icons text-sm">workspace_premium</span>
           <span className="text-xs font-bold tracking-widest">{nickname}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">{t.title}</h1>
        <h2 className="text-lg font-medium text-primary/80">{t.subtitle}</h2>
        <p className="text-sm text-slate-400 mt-4 max-w-[280px] leading-relaxed mx-auto">
          {t.description}
        </p>
      </div>

      <button 
        onClick={onStart}
        className="w-full bg-primary hover:bg-primary/90 text-background-dark font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
      >
        <span className="text-lg">{t.start}</span>
        <span className="material-icons">play_arrow</span>
      </button>

      <div className="w-full grid grid-cols-2 gap-4 mt-6">
        <div className={`glass-card p-4 rounded-xl ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
          <p className="text-xs text-slate-400 mb-1">{t.progress}</p>
          <p className="text-lg font-bold">{Math.min(100, Math.floor(points / 50))}%</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${Math.min(100, points / 50)}%` }}></div>
          </div>
        </div>
        <div className={`glass-card p-4 rounded-xl ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
          <p className="text-xs text-slate-400 mb-1">{t.rank}</p>
          <div className={`flex items-baseline gap-1 ${t.dir === 'rtl' ? 'justify-end' : 'justify-start'}`}>
            <span className="text-[10px] text-primary">{t.rankChange}</span>
            <p className="text-lg font-bold">#124</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
