
import React, { useState, useRef } from 'react';
import { Language } from '../translations';

interface ProfileProps {
  onLogout: () => void;
  t: any;
  currentLang: Language;
  onSetLang: (lang: Language) => void;
  points: number;
  nickname: string;
  username: string;
  avatar: string;
  onUpdateUsername: (newName: string) => void;
  onUpdateAvatar: (newUrl: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ 
  onLogout, t, currentLang, onSetLang, points, nickname, username, avatar, onUpdateUsername, onUpdateAvatar
}) => {
  const [restoring, setRestoring] = useState(false);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [newNameInput, setNewNameInput] = useState(username);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentLevel = Math.floor(points / 100) + 1;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRestore = () => {
    setShowRestoreDialog(false);
    setRestoring(true);
    setTimeout(() => {
      setRestoring(false);
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 3000);
    }, 1500);
  };

  const saveUsername = () => {
    if (newNameInput.trim() && newNameInput !== username) onUpdateUsername(newNameInput.trim());
    setIsEditingName(false);
  };

  return (
    <div className="flex-grow flex flex-col p-6 space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-100">{t.profile}</h2>

      <div className="glass-card p-6 rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden">
        <div className={`absolute top-0 ${t.dir === 'rtl' ? 'left-0' : 'right-0'} p-4`}>
          <div className="bg-primary/20 text-primary text-[10px] font-bold px-3 py-1 rounded-full border border-primary/20">
            {t.level} {currentLevel}
          </div>
        </div>
        
        <div className="relative mb-4 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 overflow-hidden shadow-lg shadow-primary/10 relative">
            <img className="w-full h-full object-cover" src={avatar} alt="Profile" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-icons text-white">photo_camera</span>
            </div>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          <div className="absolute bottom-1 right-1 bg-gold text-background-dark p-1 rounded-full border-2 border-background-dark shadow-md">
            <span className="material-icons text-xs">emoji_events</span>
          </div>
        </div>
        
        {isEditingName ? (
          <div className="flex flex-col items-center gap-2 w-full max-w-[200px]">
            <input type="text" autoFocus value={newNameInput} onChange={(e) => setNewNameInput(e.target.value)}
              className="bg-background-dark border border-primary/30 text-slate-100 rounded-xl px-3 py-1.5 text-center w-full focus:outline-none focus:border-primary text-sm" />
            <div className="flex gap-2">
              <button onClick={saveUsername} className="bg-primary text-background-dark text-[10px] font-bold px-4 py-1.5 rounded-lg">{t.save}</button>
              <button onClick={() => { setIsEditingName(false); setNewNameInput(username); }} className="bg-white/10 text-slate-400 text-[10px] font-bold px-4 py-1.5 rounded-lg">{t.cancel}</button>
            </div>
          </div>
        ) : (
          <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2 justify-center">
            {username}
            <button onClick={() => setIsEditingName(true)} className="material-icons text-slate-500 text-sm hover:text-primary transition-colors">edit</button>
          </h3>
        )}

        <div className="flex items-center gap-2 mt-2">
           <span className="text-gold font-bold text-xs tracking-widest">{nickname}</span>
           <span className="text-slate-600 text-xs">•</span>
           <span className="text-primary text-xs font-bold">{points} {t.stars}</span>
        </div>
      </div>

      <div className="space-y-4 pb-10">
        <div className="glass-card p-5 rounded-2xl">
          <label className="text-xs text-slate-400 font-semibold mb-3 block">{t.changeLanguage}</label>
          <div className="flex gap-2">
            {(['ar', 'fr', 'en'] as Language[]).map((l) => (
              <button key={l} onClick={() => onSetLang(l)}
                className={`flex-1 py-2 rounded-xl text-[10px] font-bold transition-all border ${
                  currentLang === l ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                }`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => setIsEditingName(true)} className="w-full glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-white/5 transition-colors text-slate-100">
          <div className="flex items-center gap-3">
            <span className="material-icons text-primary/60 text-sm">badge</span>
            <span className="text-xs font-medium">{t.changeName}</span>
          </div>
          <span className="material-icons text-slate-600 text-sm">{t.dir === 'rtl' ? 'chevron_left' : 'chevron_right'}</span>
        </button>

        <button onClick={() => fileInputRef.current?.click()} className="w-full glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-white/5 transition-colors text-slate-100">
          <div className="flex items-center gap-3">
            <span className="material-icons text-primary/60 text-sm">face</span>
            <span className="text-xs font-medium">{t.changeAvatar}</span>
          </div>
          <span className="material-icons text-slate-600 text-sm">{t.dir === 'rtl' ? 'chevron_left' : 'chevron_right'}</span>
        </button>

        <button onClick={() => setShowRestoreDialog(true)} disabled={restoring} className="w-full glass-card p-4 rounded-2xl flex items-center justify-between hover:bg-white/5 transition-colors text-slate-100">
          <div className="flex items-center gap-3">
            <span className={`material-icons text-gold text-sm ${restoring ? 'animate-spin' : ''}`}>
              {restoring ? 'sync' : 'cloud_download'}
            </span>
            <span className="text-xs font-medium">{restoring ? t.restoring : t.restoreProgress}</span>
          </div>
          {!restoring && <span className="material-icons text-slate-600 text-sm">history</span>}
        </button>

        {successMsg && <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl text-center text-[10px] animate-bounce">{t.restoreSuccess}</div>}

        <button onClick={onLogout} className="w-full border border-red-500/20 bg-red-500/5 p-4 rounded-2xl flex items-center gap-3 text-red-500 hover:bg-red-500/10 transition-colors mt-2">
          <span className="material-icons text-sm">logout</span>
          <span className="text-xs font-medium">{t.logout}</span>
        </button>
      </div>

      {showRestoreDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="glass-card w-full max-w-[300px] p-6 rounded-3xl text-center animate-in zoom-in duration-200">
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons text-3xl text-gold">cloud_sync</span>
            </div>
            <p className="text-slate-200 text-sm mb-6 leading-relaxed">{t.confirmRestore}</p>
            <div className="flex gap-3">
              <button 
                onClick={handleRestore}
                className="flex-1 bg-primary text-background-dark font-bold py-3 rounded-xl text-xs shadow-lg shadow-primary/20"
              >
                {t.restoreProgress}
              </button>
              <button 
                onClick={() => setShowRestoreDialog(false)}
                className="flex-1 bg-white/10 text-slate-400 font-bold py-3 rounded-xl text-xs"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
