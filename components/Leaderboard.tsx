
import React, { useMemo } from 'react';

interface LeaderboardProps {
  t: any;
  username: string;
  avatar: string;
  points: number;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ t, username, avatar, points }) => {
  const mockStudents = useMemo(() => [
    { name: "سارة خالد", points: 4500, avatar: "https://picsum.photos/seed/sara/100/100", rank: 1, online: true },
    { name: "Youssef Omar", points: 4250, avatar: "https://picsum.photos/seed/youssef/100/100", rank: 2, online: false },
    { name: "Leila M.", points: 3900, avatar: "https://picsum.photos/seed/layla/100/100", rank: 3, online: true },
    { name: "عمر الفاروق", points: 3100, avatar: "https://picsum.photos/seed/omar/100/100", rank: 4, online: true },
    { name: "Fatima Al-Zahra", points: 2850, avatar: "https://picsum.photos/seed/fatima/100/100", rank: 5, online: false },
  ], []);

  const currentUserRank = points > 4500 ? 1 : points > 4250 ? 2 : points > 3900 ? 3 : 124;

  return (
    <div className="flex-grow flex flex-col p-6 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className={t.dir === 'rtl' ? 'text-right' : 'text-left'}>
          <h2 className="text-2xl font-bold text-slate-100">{t.leaderboard}</h2>
          <p className="text-primary text-[10px] font-bold flex items-center gap-1 mt-1">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            {t.onlineNow}
          </p>
        </div>
        <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center">
          <span className="material-icons text-gold text-2xl">emoji_events</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className={`text-[10px] text-slate-500 font-bold uppercase tracking-widest ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
          {t.topStudents}
        </p>
        
        {mockStudents.map((student) => (
          <div key={student.rank} className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-all relative overflow-hidden">
            <div className="w-6 text-center font-bold text-slate-500 text-xs">#{student.rank}</div>
            <div className="relative">
              <div className="w-11 h-11 rounded-full border-2 border-white/10 overflow-hidden">
                <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
              </div>
              {student.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-primary border-2 border-background-dark rounded-full"></div>
              )}
            </div>
            <div className={`flex-grow ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
              <p className="text-sm font-bold text-slate-200">{student.name}</p>
              <div className="flex items-center gap-1.5">
                <span className="material-icons text-[10px] text-primary">stars</span>
                <span className="text-[10px] text-slate-500 font-bold">{student.points} {t.stars}</span>
              </div>
            </div>
            {student.rank <= 3 && (
              <span className={`material-icons text-xl ${student.rank === 1 ? 'text-gold' : student.rank === 2 ? 'text-slate-400' : 'text-orange-400'}`}>
                workspace_premium
              </span>
            )}
          </div>
        ))}

        {/* Current User Row - Stickied-style at bottom of view */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="bg-primary/10 border-2 border-primary/30 p-5 rounded-[2rem] flex items-center gap-4 shadow-2xl shadow-primary/10 transform scale-[1.02] transition-transform">
            <div className="w-8 text-center font-black text-primary text-sm">#{currentUserRank}</div>
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden">
                <img src={avatar} alt={username} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary border-2 border-background-dark rounded-full flex items-center justify-center">
                <span className="material-icons text-background-dark text-[8px] font-bold">person</span>
              </div>
            </div>
            <div className={`flex-grow ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
              <p className="text-sm font-black text-primary truncate max-w-[120px]">{username} <span className="opacity-60 text-[10px]">({t.dir === 'rtl' ? 'أنت' : 'You'})</span></p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[10px] text-slate-400 font-bold">{points} {t.stars}</span>
                <span className="text-[10px] text-primary font-bold ml-2">+{Math.floor(points/10)} {t.pointsToday}</span>
              </div>
            </div>
            <div className="text-center">
               <p className="text-[9px] text-primary/60 font-black uppercase tracking-tighter leading-none">{t.rankSuffix}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
