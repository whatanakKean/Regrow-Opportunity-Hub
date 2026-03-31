import React, { useState, useEffect, useMemo } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Job, matchJobs, UserProfile } from './services/geminiService';
import { MOCK_JOBS } from './mockData';
import Map from './components/Map';
import JobCard from './components/JobCard';
import { Search, MapPin, Briefcase, User as UserIcon, LogIn, Sparkles, Filter, X, DollarSign, ChevronRight, Languages, Calendar, ArrowLeft } from 'lucide-react';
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
  const [showFilters, setShowFilters] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');
  const [filters, setFilters] = useState({
    type: [] as string[],
    minSalary: 0,
    location: ''
  });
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
    if (filters.type.length > 0) {
      list = list.filter(j => filters.type.includes(j.type));
    }
    if (filters.minSalary > 0) {
      list = list.filter(j => {
        const salaryMatch = j.salary.match(/\$(\d+),?(\d+)?/);
        if (salaryMatch) {
          const val = parseInt(salaryMatch[1] + (salaryMatch[2] || ''));
          return val >= filters.minSalary;
        }
        return true;
      });
    }
    if (filters.location) {
      list = list.filter(j => j.location.address.includes(filters.location));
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
  }, [jobs, searchQuery, matchedJobIds, filters]);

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
    <div className="flex flex-col lg:flex-row h-screen w-full overflow-hidden bg-slate-50 text-slate-900 relative">
      {/* Sidebar */}
      <div className={cn(
        "w-full lg:w-[420px] flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-white/90 backdrop-blur-xl shadow-xl transition-all duration-300 z-10",
        mobileView === 'list' ? "h-full" : "h-auto lg:h-full"
      )}>
        <header className={cn(
          "lg:p-8 lg:space-y-8 transition-all",
          mobileView === 'map' ? "p-2 pb-2" : "p-3 space-y-3"
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 lg:gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(59,130,246,0.3)] rotate-3">
                <Briefcase className="text-white w-5 h-5 lg:w-7 lg:h-7" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold tracking-tight text-slate-900 leading-none">{t.appName}</h1>
                <p className="text-[9px] lg:text-[10px] font-mono text-blue-600 uppercase tracking-[0.2em] mt-1">{t.appSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowProfile(true)}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur opacity-20 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <img src={user.photoURL || ''} alt={user.displayName || ''} className="relative rounded-full w-8 h-8 lg:w-10 lg:h-10 border border-slate-200" />
                </motion.button>
              ) : (
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                  className="px-4 py-2 lg:px-5 lg:py-2.5 bg-slate-900 text-white rounded-xl text-xs lg:text-sm font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                >
                  {t.login}
                </motion.button>
              )}
            </div>
          </div>

          <div className={cn(
            "space-y-3 lg:space-y-4",
            mobileView === 'map' ? "hidden lg:block" : "block"
          )}>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-blue-500/10 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative">
                <Search className="absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 lg:w-4 lg:h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-3 py-2.5 lg:pl-12 lg:pr-4 lg:py-3.5 bg-slate-100 border border-slate-200 rounded-2xl text-xs lg:text-sm focus:ring-0 focus:border-blue-500/50 transition-all placeholder:text-slate-400 text-slate-900"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-2 lg:gap-3">
              <motion.button 
                whileTap={{ scale: 0.98 }}
                onClick={handleMatch}
                disabled={isMatching}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1.5 lg:gap-2 px-3 py-2.5 lg:px-4 lg:py-3.5 rounded-2xl text-xs lg:text-sm font-bold transition-all relative overflow-hidden group",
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
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "p-2.5 lg:p-3.5 rounded-2xl transition-all border",
                  showFilters 
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200" 
                    : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200 hover:text-slate-700"
                )}
              >
                <Filter className="w-4 h-4 lg:w-5 lg:h-5" />
              </motion.button>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 lg:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 lg:space-y-5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{language === 'en' ? 'Job Type' : 'ប្រភេទការងារ'}</label>
                      <div className="flex flex-wrap gap-2">
                        {['Full Time', 'Part Time', 'Contract'].map((type) => {
                          const isSelected = filters.type.includes(type);
                          return (
                            <button
                              key={type}
                              onClick={() => setFilters(prev => ({
                                ...prev,
                                type: isSelected ? prev.type.filter(t => t !== type) : [...prev.type, type]
                              }))}
                              className={cn(
                                "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border",
                                isSelected 
                                  ? "bg-blue-600 text-white border-blue-600" 
                                  : "bg-white text-slate-500 border-slate-200 hover:border-blue-300"
                              )}
                            >
                              {language === 'en' ? type : (type === 'Full Time' ? 'ពេញម៉ោង' : type === 'Part Time' ? 'ក្រៅម៉ោង' : 'កិច្ចសន្យា')}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{language === 'en' ? 'Min Salary ($)' : 'ប្រាក់បៀវត្សរ៍អប្បបរមា ($)'}</label>
                      <input 
                        type="range"
                        min="0"
                        max="5000"
                        step="100"
                        value={filters.minSalary}
                        onChange={(e) => setFilters(prev => ({ ...prev, minSalary: parseInt(e.target.value) }))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-slate-500">
                        <span>$0</span>
                        <span className="text-blue-600">${filters.minSalary}</span>
                        <span>$5000+</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{language === 'en' ? 'Location' : 'ទីតាំង'}</label>
                      <select 
                        value={filters.location}
                        onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-0 focus:border-blue-500 outline-none"
                      >
                        <option value="">{language === 'en' ? 'All Locations' : 'គ្រប់ទីតាំង'}</option>
                        <option value="Phnom Penh">Phnom Penh</option>
                        <option value="Siem Reap">Siem Reap</option>
                        <option value="Battambang">Battambang</option>
                      </select>
                    </div>

                    <button 
                      onClick={() => setFilters({ type: [], minSalary: 0, location: '' })}
                      className="w-full py-2 text-[10px] font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all uppercase tracking-widest"
                    >
                      {language === 'en' ? 'Reset Filters' : 'កំណត់ឡើងវិញ'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className={cn(
          "flex-1 overflow-y-auto px-4 lg:px-6 pb-6 lg:pb-8 space-y-3 lg:space-y-4 custom-scrollbar",
          mobileView === 'map' ? "hidden lg:block" : "block"
        )}>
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
      </div>

      {/* Main Content */}
      <div className={cn(
        "flex-1 relative h-full z-10",
        mobileView === 'map' ? "block" : "hidden lg:block"
      )}>
        {/* Floating Stats or Controls */}
        <div className="absolute top-4 left-4 lg:top-8 lg:left-8 z-20 flex gap-3 transition-all duration-300 pointer-events-none">
          <div className="glass px-3 py-1.5 lg:px-4 lg:py-2 rounded-full flex items-center gap-2 text-[10px] lg:text-xs font-bold border-slate-200 shadow-sm pointer-events-auto">
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
            <span className="text-slate-700">{t.liveMarket}</span>
          </div>
        </div>

        <Map 
          jobs={filteredJobs} 
          selectedJobId={selectedJob?.id}
          onSelectJob={setSelectedJob}
          center={mapCenter}
        />
      </div>

      {/* Mobile Toggle */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex bg-slate-900/90 text-white rounded-full p-1 shadow-2xl border border-white/10 backdrop-blur-md">
        <button 
          onClick={() => setMobileView('list')}
          className={cn(
            "px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2",
            mobileView === 'list' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
          )}
        >
          <Briefcase className="w-4 h-4" />
          {t.list}
        </button>
        <button 
          onClick={() => setMobileView('map')}
          className={cn(
            "px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2",
            mobileView === 'map' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
          )}
        >
          <MapPin className="w-4 h-4" />
          {t.map}
        </button>
        <div className="w-[1px] h-4 bg-white/20 mx-1 self-center" />
        <button 
          onClick={() => setLanguage(language === 'en' ? 'km' : 'en')}
          className="px-4 py-2 rounded-full text-xs font-bold transition-all text-slate-300 hover:text-white flex items-center gap-1.5 uppercase"
        >
          <Languages className="w-4 h-4" />
          {language}
        </button>
      </div>



      {/* Language Slider - Top Right */}
      <AnimatePresence mode="wait">
        {!selectedJob && (
          <motion.div 
            key="lang-slider"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="hidden lg:block absolute top-8 right-8 z-20 pointer-events-none"
          >
            <div className="relative flex p-0.5 bg-white/90 backdrop-blur-md rounded-full w-[100px] border border-slate-200 shadow-sm overflow-hidden pointer-events-auto">
              <button
                onClick={() => setLanguage('en')}
                className={cn(
                  "relative z-10 flex-1 py-1 text-[9px] font-bold transition-all duration-300 rounded-full uppercase tracking-tighter",
                  language === 'en' ? "text-blue-600" : "text-slate-400 hover:text-slate-500"
                )}
              >
                {language === 'en' && (
                  <motion.div
                    layoutId="activeLang"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-100"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-20">EN</span>
              </button>
              
              <button
                onClick={() => setLanguage('km')}
                className={cn(
                  "relative z-10 flex-1 py-1 text-[9px] font-bold transition-all duration-300 rounded-full uppercase tracking-tighter",
                  language === 'km' ? "text-blue-600" : "text-slate-400 hover:text-slate-500"
                )}
              >
                {language === 'km' && (
                  <motion.div
                    layoutId="activeLang"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-100"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-20">ខ្មែរ</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Job Detail Overlay */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            key={`job-detail-${selectedJob.id}`}
            initial={mobileView === 'map' ? { y: '100%', opacity: 0 } : { x: '100%', opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={mobileView === 'map' ? { y: '100%', opacity: 0 } : { x: '100%', opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
              "z-50 lg:z-20 flex flex-col overflow-hidden border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)] glass",
              // Mobile Map View: Bottom Card
              mobileView === 'map' 
                ? "fixed bottom-24 inset-x-4 max-lg:h-auto max-lg:max-h-[50vh] rounded-[2rem] lg:absolute lg:inset-auto lg:right-8 lg:top-8 lg:bottom-8 lg:w-[480px] lg:rounded-[2.5rem]" 
                : "fixed inset-0 rounded-none lg:absolute lg:inset-auto lg:right-8 lg:top-8 lg:bottom-8 lg:w-[480px] lg:rounded-[2.5rem]"
            )}
          >
            <div className={cn(
              "relative bg-slate-50/50 border-b border-slate-100 transition-all",
              mobileView === 'map' ? "p-3 pb-2 lg:p-8 lg:pb-6" : "p-4 pb-4 lg:p-8 lg:pb-6"
            )}>
              <button 
                onClick={() => setSelectedJob(null)}
                className={cn(
                  "absolute p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10",
                  mobileView === 'map' ? "right-2 top-2 lg:right-6 lg:top-6" : "right-4 lg:right-6 top-4 lg:top-6"
                )}
                aria-label={t.back}
              >
                <X className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>
              
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-[0_8px_20px_rgba(59,130,246,0.2)] shrink-0">
                  <Briefcase className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div className="pr-10 lg:pr-14">
                  <h2 className="text-lg lg:text-xl font-bold text-slate-900 leading-tight tracking-tight transition-all">
                    {selectedJob.title}
                  </h2>
                  <p className="text-sm lg:text-base text-blue-600 font-medium mt-0.5">
                    {selectedJob.company}
                  </p>
                </div>
              </div>
            </div>

            <div className={cn(
              "space-y-3 lg:space-y-6 transition-all",
              mobileView === 'map' ? "p-3 py-2 lg:p-8 lg:py-6" : "p-4 pt-4 lg:p-8 lg:pt-6"
            )}>
              <div className="flex flex-wrap gap-3 lg:gap-6">
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] lg:text-sm font-medium">
                  <MapPin className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-blue-500" />
                  {selectedJob.location.address}
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] lg:text-sm font-medium">
                  <DollarSign className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-green-600" />
                  {selectedJob.salary}
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] lg:text-sm font-medium">
                  <Calendar className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-blue-400" />
                  <span className="text-slate-400 font-bold uppercase tracking-tighter mr-1">{t.deadline}:</span>
                  {selectedJob.deadline}
                </div>
              </div>
            </div>

            <div className={cn(
              "flex-1 overflow-y-auto px-4 lg:px-8 space-y-6 lg:space-y-8 custom-scrollbar transition-all",
              mobileView === 'map' ? "hidden lg:block" : "block"
            )}>
              {selectedJob.companyOverview && (
                <section>
                  <div className="flex items-center gap-3 mb-3 lg:mb-4">
                    <div className="w-1 h-3 lg:h-4 bg-blue-500 rounded-full" />
                    <h3 className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.companyOverview}</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base font-normal">{selectedJob.companyOverview}</p>
                </section>
              )}

              <section>
                <div className="flex items-center gap-3 mb-3 lg:mb-4">
                  <div className="w-1 h-3 lg:h-4 bg-blue-500 rounded-full" />
                  <h3 className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.theMission}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm lg:text-base font-normal">{selectedJob.description}</p>
              </section>

              {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-3 lg:mb-4">
                    <div className="w-1 h-3 lg:h-4 bg-blue-500 rounded-full" />
                    <h3 className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.requirementsList}</h3>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-2 text-slate-600 text-sm lg:text-base font-normal">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} className="leading-relaxed pl-1">{req}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <div className="flex items-center gap-3 mb-3 lg:mb-4">
                  <div className="w-1 h-3 lg:h-4 bg-blue-500 rounded-full" />
                  <h3 className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{t.requiredArsenal}</h3>
                </div>
                <div className="flex flex-wrap gap-2 lg:gap-2.5">
                  {selectedJob.skills.map(skill => (
                    <span key={skill} className="px-3 lg:px-4 py-1.5 lg:py-2 bg-slate-100 text-slate-700 rounded-xl text-xs lg:text-sm font-medium border border-slate-200 hover:border-blue-500/50 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <div className="h-6 lg:h-10" /> {/* Spacer */}
            </div>

            <div className="p-4 lg:p-8 pt-0 space-y-3">
              <motion.button 
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 lg:py-4 bg-blue-600 text-white rounded-2xl font-bold text-base lg:text-lg hover:bg-blue-500 transition-all shadow-[0_15px_30px_rgba(59,130,246,0.2)] active:scale-[0.98] flex items-center justify-center gap-3">
                {t.initiateApplication}
                <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
              </motion.button>
              {mobileView === 'list' ? (
                <button 
                  onClick={() => {
                    setMobileView('map');
                    setSelectedJob(selectedJob); // Keep it selected to show on map
                  }}
                  className="lg:hidden w-full py-3 bg-slate-100 text-slate-700 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {t.map}
                </button>
              ) : (
                <button 
                  onClick={() => setMobileView('list')}
                  className="lg:hidden w-full py-3 bg-slate-100 text-slate-700 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Briefcase className="w-4 h-4 text-blue-500" />
                  {t.viewDetails}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              <div className="p-6 lg:p-10">
                <div className="flex justify-between items-center mb-8 lg:mb-10">
                  <div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">{t.yourIdentity}</h2>
                    <p className="text-slate-500 text-xs lg:text-sm mt-1 font-mono uppercase tracking-widest">{t.profileConfig}</p>
                  </div>
                  <button onClick={() => setShowProfile(false)} className="p-2.5 lg:p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all border border-slate-200">
                    <X className="w-4 h-4 lg:w-5 lg:h-5 text-slate-500" />
                  </button>
                </div>

                <div className="space-y-6 lg:space-y-8">
                  <div className="space-y-2 lg:space-y-3">
                    <label className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.skillArsenal}</label>
                    <input 
                      type="text"
                      placeholder={t.skillsPlaceholder}
                      className="w-full px-4 py-3 lg:px-6 lg:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900 placeholder:text-slate-400 text-sm lg:text-base"
                      value={userProfile.skills.join(', ')}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }))}
                    />
                  </div>
                  <div className="space-y-2 lg:space-y-3">
                    <label className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.professionalBio}</label>
                    <textarea 
                      rows={4}
                      placeholder={t.bioPlaceholder}
                      className="w-full px-4 py-3 lg:px-6 lg:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900 placeholder:text-slate-400 resize-none text-sm lg:text-base"
                      value={userProfile.bio}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, bio: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2 lg:space-y-3">
                    <label className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{t.targetCompensation}</label>
                    <input 
                      type="number"
                      className="w-full px-4 py-3 lg:px-6 lg:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-0 focus:border-blue-500/50 transition-all text-slate-900 text-sm lg:text-base"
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
                  className="w-full mt-8 lg:mt-12 py-4 lg:py-5 bg-blue-600 text-white rounded-2xl font-bold text-base lg:text-lg hover:bg-blue-500 transition-all shadow-[0_15px_30px_rgba(59,130,246,0.2)] active:scale-[0.98]"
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
