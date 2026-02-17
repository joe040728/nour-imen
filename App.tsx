
import React, { useState, useEffect, useMemo } from 'react';
import { TabType, UserProgress } from './types';
import { Language, translations } from './translations';
import Home from './components/Home';
import Lessons from './components/Lessons';
import BottomNav from './components/BottomNav';
import Login from './components/Login';
import Profile from './components/Profile';
import Leaderboard from './components/Leaderboard';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [lang, setLang] = useState<Language>('ar');
  
  const [points, setPoints] = useState(0);
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  const t = translations[lang];

  // Handle Session on mount
  useEffect(() => {
    const user = authService.getActiveUser();
    if (user) {
      setIsAuthenticated(true);
      setPoints(user.points);
      setUsername(user.username);
      setAvatar(user.avatar);
      setCompletedStages(user.completedStages || []);
    }
  }, []);

  // Sync progress back to auth service whenever it changes
  useEffect(() => {
    if (isAuthenticated) {
      authService.updateProgress({
        points,
        username,
        avatar,
        isAuthenticated: true,
        completedStages
      });
    }
  }, [points, username, avatar, isAuthenticated, completedStages]);

  const currentLevel = useMemo(() => Math.floor(points / 100) + 1, [points]);

  const nickname = useMemo(() => {
    if (points < 100) return lang === 'ar' ? 'باحث مبتدئ' : lang === 'fr' ? 'Chercheur Débutant' : 'Novice Researcher';
    if (points < 500) return lang === 'ar' ? 'طالب علم' : lang === 'fr' ? 'Étudiant en Science' : 'Science Student';
    if (points < 1500) return lang === 'ar' ? 'متفكر' : lang === 'fr' ? 'Penseur' : 'Thinker';
    if (points < 3000) return lang === 'ar' ? 'باحث قدير' : lang === 'fr' ? 'Chercheur Émérite' : 'Distinguished Researcher';
    return lang === 'ar' ? 'علاّمة' : lang === 'fr' ? 'Savant' : 'Scholar';
  }, [points, lang]);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const handleAuthenticated = () => {
    const user = authService.getActiveUser();
    if (user) {
      setIsAuthenticated(true);
      setPoints(user.points);
      setUsername(user.username);
      setAvatar(user.avatar);
      setCompletedStages(user.completedStages || []);
      setActiveTab('home');
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setActiveTab('home');
  };

  const handleStageComplete = (stageId: number) => {
    if (!completedStages.includes(stageId)) {
      setCompletedStages(prev => [...prev, stageId]);
    }
  };

  const renderContent = () => {
    if (!isAuthenticated) return <Login onAuthenticated={handleAuthenticated} t={t} />;

    switch (activeTab) {
      case 'home': return <Home onStart={() => setActiveTab('lessons')} t={t} points={points} nickname={nickname} />;
      case 'lessons': return <Lessons t={t} onAddPoints={(pts) => setPoints(p => p + pts)} completedStages={completedStages} onStageComplete={handleStageComplete} />;
      case 'leaderboard': return <Leaderboard t={t} username={username} avatar={avatar} points={points} />;
      case 'profile': return <Profile 
        onLogout={handleLogout} 
        t={t} 
        currentLang={lang} 
        onSetLang={setLang} 
        points={points} 
        nickname={nickname} 
        username={username} 
        avatar={avatar} 
        onUpdateUsername={setUsername}
        onUpdateAvatar={setAvatar}
      />;
      default: return <Home onStart={() => setActiveTab('lessons')} t={t} points={points} nickname={nickname} />;
    }
  };

  return (
    <div className={`max-w-md mx-auto min-h-screen flex flex-col relative overflow-hidden geometric-bg bg-background-dark ${t.dir === 'rtl' ? 'font-arabic' : 'font-sans'}`}>
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      
      {isAuthenticated && (
        <header className="p-6 flex justify-between items-center z-10 shrink-0 animate-in slide-in-from-top duration-500">
          <div className={`flex items-center gap-3 ${t.dir === 'rtl' ? 'flex-row' : 'flex-row-reverse text-left'}`}>
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden shadow-sm">
                <img className="w-full h-full object-cover" src={avatar} alt="User" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-background-dark text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-background-dark">
                {currentLevel}
              </div>
            </div>
            <div className={t.dir === 'rtl' ? 'text-right' : 'text-left'}>
              <h3 className="text-xs font-bold text-slate-400 truncate max-w-[100px]">{username}</h3>
              <div className={`flex items-center gap-1 text-gold ${t.dir === 'rtl' ? '' : 'flex-row-reverse'}`}>
                <span className="material-icons text-[10px]">workspace_premium</span>
                <span className="text-[10px] font-semibold">{nickname}</span>
              </div>
            </div>
          </div>
          <div className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-xl flex items-center gap-2">
            <span className="material-icons text-primary text-xs">stars</span>
            <span className="text-primary font-bold text-sm">{points.toLocaleString()}</span>
          </div>
        </header>
      )}

      <main className={`flex-grow overflow-y-auto z-10 ${isAuthenticated ? 'pb-32' : 'pb-0'}`}>
        {renderContent()}
      </main>

      {isAuthenticated && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} t={t} />}
    </div>
  );
};

export default App;
