import React, { useState, useEffect, useMemo } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Job, matchJobs, UserProfile } from './services/geminiService';
import { MOCK_JOBS } from './mockData';
import Map from './components/Map';
import JobCard from './components/JobCard';
import { Search, MapPin, Briefcase, User as UserIcon, LogIn, Sparkles, Filter, X, DollarSign, ChevronRight, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { translations, Language } from './translations';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [matchedJobIds, setMatchedJobIds] = useState<string[]>([]);
  const [showProfile, setShowProfile] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    skills: ['React', 'TypeScript', 'Tailwind'],
    bio: 'Frontend developer looking for new opportunities.',
    preferences: {
      categories: ['Engineering'],
      minSalary: 100000
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) setUserProfile(prev => ({ ...prev, name: u.displayName || '' }));
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleMatch = async () => {
    setIsMatching(true);
    try {
      const matches = await matchJobs(userProfile, jobs);
      setMatchedJobIds(matches);
    } catch (error) {
      console.error("Matching Error:", error);
    } finally {
      setIsMatching(false);
    }
  };

  const filteredJobs = useMemo(() => {
    let list = jobs;
    if (searchQuery) {
      list = list.filter(j => 
        j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (matchedJobIds.length > 0) {
      list = [...list].sort((a, b) => {
        const aIndex = matchedJobIds.indexOf(a.id);
        const bIndex = matchedJobIds.indexOf(b.id);
        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      });
    }
    return list;
  }, [jobs, searchQuery, matchedJobIds]);

  const mapCenter = useMemo(() => {
    // If a job is selected, we offset the center slightly to the right 
    // so the marker appears more to the left (not covered by the right sidebar)
    if (selectedJob) {
      return [selectedJob.location.lat, selectedJob.location.lng + 0.02] as [number, number];
    }
    if (filteredJobs.length > 0) return [filteredJobs[0].location.lat, filteredJobs[0].location.lng] as [number, number];
    return [13.3671, 103.8448] as [number, number];
  }, [selectedJob, filteredJobs]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <div className="w-[420px] flex flex-col border-r border-slate-200 bg-white/90 backdrop-blur-xl z-10 shadow-xl">
        <header className="p-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(59,130,246,0.3)] rotate-3">
                <Briefcase className="text-white w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 leading-none">{t.appName}</h1>
                <p className="text-[10px] font-mono text-blue-600 uppercase tracking-[0.2em] mt-1">{t.appSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <button 
                  onClick={() => setShowProfile(true)}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur opacity-20 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <img src={user.photoURL || ''} alt={user.displayName || ''} className="relative rounded-full w-10 h-10 border border-slate-200" />
                </button>
              ) : (
                <button 
                  onClick={handleLogin}
                  className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                >
                  {t.login}
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-blue-500/10 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-100 border border-slate-200 rounded-2xl text-sm focus:ring-0 focus:border-blue-500/50 transition-all placeholder:text-slate-400 text-slate-900"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleMatch}
                disabled={isMatching}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all relative overflow-hidden group",
                  matchedJobIds.length > 0 
                    ? "bg-blue-50 text-blue-600 border border-blue-200"
                    : "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-200/50"
                )}
              >
                {isMatching && (
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-1/2"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  />
                )}
                <Sparkles className={cn("w-4 h-4", isMatching && "animate-spin")} />
                <span className="relative z-10">{isMatching ? t.aiMatching : matchedJobIds.length > 0 ? t.refreshMatch : t.findMatch}</span>
              </button>
              <button className="p-3.5 bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 hover:text-slate-700 transition-all border border-slate-200">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-6 pb-8 space-y-4 custom-scrollbar">
          <div className="flex items-center justify-between px-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {filteredJobs.length} {t.opportunities}
              </span>
            </div>
            {matchedJobIds.length > 0 && (
              <span className="text-[9px] font-black text-blue-400 bg-blue-500/10 px-2 py-1 rounded-md uppercase tracking-tighter border border-blue-500/20">
                {t.aiOptimized}
              </span>
            )}
          </div>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => (
              <JobCard 
                key={job.id} 
                job={job} 
                isSelected={selectedJob?.id === job.id}
                onClick={() => setSelectedJob(job)}
                matchRank={matchedJobIds.length > 0 ? matchedJobIds.indexOf(job.id) : undefined}
                t={t}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">{t.noJobsFound}</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 flex flex-col items-center gap-4 bg-white/50">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <Languages className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Language' : 'ភាសា'}</span>
          </div>
          
          <div className="relative flex p-1 bg-slate-100 rounded-xl w-full max-w-[200px] border border-slate-200/50">
            <button
              onClick={() => setLanguage('en')}
              className={cn(
                "relative z-10 flex-1 py-2 text-[10px] font-black transition-all duration-300 rounded-lg uppercase tracking-tighter",
                language === 'en' ? "text-blue-600" : "text-slate-400 hover:text-slate-500"
              )}
            >
              {language === 'en' && (
                <motion.div
                  layoutId="activeLang"
                  className="absolute inset-0 bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-200/50"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-20">English</span>
            </button>
            
            <button
              onClick={() => setLanguage('km')}
              className={cn(
                "relative z-10 flex-1 py-2 text-[10px] font-black transition-all duration-300 rounded-lg uppercase tracking-tighter",
                language === 'km' ? "text-blue-600" : "text-slate-400 hover:text-slate-500"
              )}
            >
              {language === 'km' && (
                <motion.div
                  layoutId="activeLang"
                  className="absolute inset-0 bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-slate-200/50"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-20">ភាសាខ្មែរ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        <Map 
          jobs={filteredJobs} 
          selectedJobId={selectedJob?.id}
          onSelectJob={setSelectedJob}
          center={mapCenter}
        />

        {/* Floating Stats or Controls could go here */}
        <div className="absolute top-8 left-8 z-20 flex gap-3">
          <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold border-slate-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
            <span className="text-slate-700">{t.liveMarket}</span>
          </div>
        </div>

        {/* Job Detail Overlay */}
        <AnimatePresence>
          {selectedJob && (
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-8 top-8 bottom-8 w-[480px] glass rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-20 flex flex-col overflow-hidden border-white/40"
            >
              <div className="p-8 pb-6 relative bg-slate-50/50 border-b border-slate-100">
                <button 
                  onClick={() => setSelectedJob(null)}
                  className="absolute right-6 top-6 p-2.5 bg-white hover:bg-slate-100 rounded-xl transition-all border border-slate-200 shadow-sm"
                >
                  <X className="w-4 h-4 text-slate-500" />
                </button>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-[0_8px_20px_rgba(59,130,246,0.2)] shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="pr-10">
                    <h2 className="text-xl font-bold text-slate-900 leading-tight tracking-tight">{selectedJob.title}</h2>
                    <p className="text-base text-blue-600 font-medium mt-0.5">{selectedJob.company}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-6 space-y-6">
                <div className="flex gap-6">
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    {selectedJob.location.address}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    {selectedJob.salary}
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-8 space-y-8 custom-scrollbar">
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-4 bg-blue-500 rounded-full" />
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.theMission}</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-lg font-normal">{selectedJob.description}</p>
                </section>

                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-4 bg-blue-500 rounded-full" />
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.requiredArsenal}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedJob.skills.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium border border-slate-200 hover:border-blue-500/50 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="h-10" /> {/* Spacer */}
              </div>

              <div className="p-8 pt-0">
                <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-500 transition-all shadow-[0_15px_30px_rgba(59,130,246,0.2)] active:scale-[0.98] flex items-center justify-center gap-3">
                  {t.initiateApplication}
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfile(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-lg glass rounded-[3rem] shadow-2xl overflow-hidden border-white/60"
            >
              <div className="p-10">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{t.yourIdentity}</h2>
                    <p className="text-slate-500 text-sm mt-1 font-mono uppercase tracking-widest">{t.profileConfig}</p>
                  </div>
                  <button onClick={() => setShowProfile(false)} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all border border-slate-200">
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.skillArsenal}</label>
                    <input 
                      type="text"
                      placeholder={t.skillsPlaceholder}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900 placeholder:text-slate-400"
                      value={userProfile.skills.join(', ')}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }))}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.professionalBio}</label>
                    <textarea 
                      rows={4}
                      placeholder={t.bioPlaceholder}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900 placeholder:text-slate-400 resize-none"
                      value={userProfile.bio}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, bio: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.targetCompensation}</label>
                    <input 
                      type="number"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900"
                      value={userProfile.preferences.minSalary}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, preferences: { ...prev.preferences, minSalary: parseInt(e.target.value) } }))}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setShowProfile(false);
                    handleMatch();
                  }}
                  className="w-full mt-12 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all shadow-[0_15px_30px_rgba(59,130,246,0.2)] active:scale-[0.98]"
                >
                  {t.syncOptimize}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}
