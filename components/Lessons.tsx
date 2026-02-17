
import React, { useState, useMemo } from 'react';
import { geminiService } from '../services/geminiService';

interface LessonsProps {
  t: any;
  onAddPoints: (pts: number) => void;
  completedStages: number[];
  onStageComplete: (id: number) => void;
}

interface Question {
  text: string;
  verse?: string;
  options: string[];
  answerIndex: number;
}

interface Stage {
  id: number;
  title: string;
  icon: string;
  questionPool: Question[];
}

const Lessons: React.FC<LessonsProps> = ({ t, onAddPoints, completedStages, onStageComplete }) => {
  const [query, setQuery] = useState('');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  
  const [activeStage, setActiveStage] = useState<Stage | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [sessionCorrectCount, setSessionCorrectCount] = useState(0);
  const [isStageFinished, setIsStageFinished] = useState(false);

  const stages: Stage[] = [
    { 
      id: 1, 
      title: "خلق الإنسان", 
      icon: "person", 
      questionPool: [
        { text: "ما هي الأطوار التي ذكرها القرآن في تكوين الجنين بالترتيب؟", verse: "ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا", options: ["علقة، مضغة، نطفة", "نطفة، علقة، مضغة", "مضغة، نطفة، علقة"], answerIndex: 1 },
        { text: "أي من هذه الأطوار يعني 'الشيء الذي يتعلق' بجدار الرحم؟", verse: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ", options: ["النطفة", "المضغة", "العلقة"], answerIndex: 2 },
        { text: "ما المقصود بـ 'بصمة البنان' المذكورة في سورة القيامة؟", verse: "أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ", options: ["بصمة الأصبع الفريدة", "طول الأصابع", "عظام الكف"], answerIndex: 0 },
        { text: "في أي عضو ذكر القرآن أن السمع مقدم على البصر في أغلب الآيات؟", verse: "وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ", options: ["القلب", "السمع", "البصر"], answerIndex: 1 },
        { text: "ما هي المادة الأساسية التي خلق منها الإنسان في بداية الخلق؟", options: ["النار", "الماء والطين", "الرياح"], answerIndex: 1 },
        { text: "كم عدد المفاصل التي ذكرت في الأحاديث النبوية وأثبتها العلم؟", options: ["360 مفصلاً", "200 مفصل", "150 مفصلاً"], answerIndex: 0 }
      ]
    },
    { 
      id: 2, 
      title: "ظواهر الفضاء", 
      icon: "rocket_launch", 
      questionPool: [
        { text: "أي من هذه الآيات تشير إلى توسع الكون؟", verse: "وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ", options: ["سورة الذاريات", "سورة النبأ", "سورة الزمر"], answerIndex: 0 },
        { text: "ما معنى 'السقف المحفوظ' في سياق الغلاف الجوي؟", verse: "وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا", options: ["سقف الكعبة", "الغلاف الجوي الحامي", "طبقة السحب"], answerIndex: 1 },
        { text: "ما المقصود بـ 'الخنس الكنس'؟", options: ["الشهب", "الثقوب السوداء", "الرياح"], answerIndex: 1 },
        { text: "ما معنى 'النجم الثاقب'؟", options: ["نجم يثقب الظلام", "بركان", "قمر"], answerIndex: 0 },
        { text: "ما الذي أشارت إليه سورة الرحمن في وصف نهاية الكون؟", options: ["انشقاق القمر", "وردة كالدهان", "صوت الرعد"], answerIndex: 1 }
      ]
    },
    { 
      id: 3, 
      title: "دورة المياه", 
      icon: "water_drop", 
      questionPool: [
        { text: "ماذا يقصد بكلمة 'لواقح' في سياق الرياح والسحب؟", verse: "وَأَرْسَلْنَا الرِّيَاحَ لَوَاقِحَ", options: ["مبشرة", "ملقحة للسحب", "باردة"], answerIndex: 1 },
        { text: "أين تقع 'البرزخ' المذكور في سورة الرحمن؟", options: ["بين النجوم", "بين البحرين", "بين الجبال"], answerIndex: 1 },
        { text: "ما معنى 'المعصرات'؟", options: ["العواصف", "السحب الممطرة", "الأشجار"], answerIndex: 1 }
      ]
    },
    { 
      id: 4, 
      title: "الجبال والأوتاد", 
      icon: "terrain", 
      questionPool: [
        { text: "كيف وصف القرآن دور الجبال في توازن الأرض؟", options: ["زينة", "رواسي وأوتاد", "منابع للمياه"], answerIndex: 1 },
        { text: "أثبت العلم أن للجبال جذوراً، ماذا يطلق القرآن عليها؟", verse: "وَالْجِبَالَ أَوْتَادًا", options: ["أعمدة", "أوتاد", "أوتار"], answerIndex: 1 }
      ]
    }
  ];

  // Select 4 random questions unique to this session/user
  const activeQuestions = useMemo(() => {
    if (!activeStage) return [];
    const pool = [...activeStage.questionPool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 4);
  }, [activeStage]);

  const handleAsk = () => {
    if (!query.trim()) return;
    setLoading(true);
    setExplanation(null);
    
    // Simulate thinking, then block with warning
    setTimeout(() => {
        setExplanation(t.cheatWarning);
        setLoading(false);
    }, 600);
  };

  const handlePlayAudio = async (text: string) => {
    if (isPlayingAudio) return;
    setIsPlayingAudio(true);
    await geminiService.playVerse(text);
    setIsPlayingAudio(false);
  };

  const submitQuiz = (index: number) => {
    if (isAnswerRevealed) return;
    setQuizAnswer(index);
    setIsAnswerRevealed(true);
    
    if (index === activeQuestions[currentQuestionIdx].answerIndex) {
      onAddPoints(25); 
      setSessionCorrectCount(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIdx < activeQuestions.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
        setQuizAnswer(null);
        setIsAnswerRevealed(false);
      } else {
        // Mark as 100% completed
        onStageComplete(activeStage!.id);
        setIsStageFinished(true);
      }
    }, 1800);
  };

  const closeStage = () => {
    setActiveStage(null);
    setCurrentQuestionIdx(0);
    setQuizAnswer(null);
    setIsAnswerRevealed(false);
    setSessionCorrectCount(0);
    setIsStageFinished(false);
  };

  if (activeStage) {
    const currentQuestion = activeQuestions[currentQuestionIdx];
    const totalQuestions = activeQuestions.length;
    const progressPercent = (currentQuestionIdx / totalQuestions) * 100;

    if (isStageFinished) {
      return (
        <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center animate-in zoom-in duration-500">
          <div className="relative mb-8">
             <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-150 animate-pulse"></div>
             <div className="relative w-40 h-40 bg-background-dark border-4 border-primary rounded-full flex items-center justify-center glow-effect">
                <span className="material-icons text-7xl text-primary">auto_awesome</span>
             </div>
          </div>
          <h2 className="text-4xl font-bold text-primary mb-4 drop-shadow-lg">{t.ahsant}</h2>
          <p className="text-slate-300 mb-8 max-w-[240px] leading-relaxed">
            {t.completed}
          </p>
          <button onClick={closeStage} className="w-full bg-primary text-background-dark font-black py-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all">
            {t.finish}
          </button>
        </div>
      );
    }

    return (
      <div className="p-6 animate-in slide-in-from-bottom duration-300">
        <button onClick={closeStage} className="flex items-center gap-2 text-slate-400 mb-6 font-bold">
          <span className="material-icons">{t.dir === 'rtl' ? 'arrow_forward' : 'arrow_back'}</span>
          {t.back}
        </button>
        
        <div className="glass-card p-6 rounded-[2rem] text-center mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-500">{currentQuestionIdx + 1} / {totalQuestions}</span>
            <span className="text-xs font-bold text-primary">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-4">
            <div className="bg-primary h-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <h3 className="text-xl font-bold text-slate-100">{activeStage.title}</h3>
        </div>

        <div className="glass-card p-6 rounded-[2rem] space-y-4 relative overflow-hidden">
          <div className="flex justify-between items-start">
             <p className="text-gold font-bold text-sm mb-2 uppercase tracking-tighter">{t.quiz}</p>
             {currentQuestion?.verse && (
                <button 
                  onClick={() => handlePlayAudio(currentQuestion.verse!)}
                  disabled={isPlayingAudio}
                  className={`flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full border border-primary/20 ${isPlayingAudio ? 'bg-primary/20 text-primary' : 'bg-primary/5 text-primary/80 hover:bg-primary/10'}`}
                >
                  <span className={`material-icons text-xs ${isPlayingAudio ? 'animate-pulse' : ''}`}>volume_up</span>
                  {t.listenVerse}
                </button>
             )}
          </div>
          <p className="text-slate-100 mb-6 leading-relaxed text-lg font-medium">{currentQuestion?.text}</p>
          <div className="space-y-3">
            {currentQuestion?.options.map((option, idx) => (
              <button
                key={idx}
                disabled={isAnswerRevealed}
                onClick={() => submitQuiz(idx)}
                className={`w-full p-4 rounded-xl border text-sm transition-all text-right flex items-center justify-between ${
                  isAnswerRevealed 
                    ? idx === currentQuestion.answerIndex ? 'bg-green-500/20 border-green-500 text-green-400' : quizAnswer === idx ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-white/10 text-slate-500'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 active:scale-[0.98]'
                }`}
              >
                <span className="font-medium">{option}</span>
                {isAnswerRevealed && idx === currentQuestion.answerIndex && <span className="material-icons text-sm">check_circle</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col p-6 space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">{t.explore}</h2>
          <p className="text-slate-500 text-xs mt-1">أكمل جميع المراحل للوصول لرتبة العلماء</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <span className="material-icons text-primary text-xl">science</span>
        </div>
      </div>

      <div className="space-y-4 relative">
        <div className={`absolute top-0 bottom-0 ${t.dir === 'rtl' ? 'right-7' : 'left-7'} w-0.5 bg-white/5 z-0`}></div>
        {stages.map((stage, index) => {
          const isUnlocked = index === 0 || completedStages.includes(stages[index - 1].id);
          const isCompleted = completedStages.includes(stage.id);
          
          return (
            <button 
              key={stage.id} 
              disabled={!isUnlocked}
              onClick={() => setActiveStage(stage)}
              className={`w-full glass-card p-5 rounded-[1.5rem] flex items-center gap-4 border-2 transition-all relative z-10 group ${
                isUnlocked ? 'hover:border-primary/40 border-transparent active:scale-[0.99]' : 'opacity-40 cursor-not-allowed border-transparent grayscale'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isCompleted ? 'bg-primary text-background-dark' : isUnlocked ? 'bg-white/5 text-slate-400' : 'bg-white/5 text-slate-700'}`}>
                <span className="material-icons">{isCompleted ? 'check_circle' : !isUnlocked ? 'lock' : stage.icon}</span>
              </div>
              <div className="flex-grow text-right">
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-sm font-bold ${isUnlocked ? 'text-slate-200' : 'text-slate-500'}`}>{stage.title}</span>
                  <span className="text-[10px] text-slate-500 font-bold">{isCompleted ? '100%' : '0%'}</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full transition-all duration-700" style={{ width: isCompleted ? '100%' : '0%' }}></div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="glass-card p-5 rounded-3xl border-dashed border-red-500/30 mt-4 relative overflow-hidden bg-red-500/5">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-icons text-red-500 text-sm animate-pulse">policy</span>
          <p className="text-[10px] text-red-400 font-black tracking-widest uppercase">{t.aiSearch}</p>
        </div>
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.aiPlaceholder}
            className={`w-full bg-background-dark/50 border border-primary/10 rounded-xl py-3 px-4 text-xs focus:outline-none text-slate-100 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}
          />
          <button onClick={handleAsk} disabled={loading} className={`absolute top-1.5 bg-red-600 text-white p-1.5 rounded-lg hover:bg-red-700 transition-colors ${t.dir === 'rtl' ? 'left-2' : 'right-2'}`}>
            <span className="material-icons text-sm">{loading ? 'sync' : 'psychology'}</span>
          </button>
        </div>
        {explanation && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl animate-bounce">
            <p className="text-sm text-red-500 font-black text-center italic">{explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lessons;
