import { Job } from '../services/geminiService';
import { cn } from '../lib/utils';
import { Briefcase, MapPin, DollarSign, ChevronRight, Sparkles, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  onClick: () => void;
  t: any;
}

export default function JobCard({ job, isSelected, onClick, matchRank, t }: JobCardProps & { matchRank?: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "p-4 lg:p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group",
        isSelected 
          ? "bg-blue-50 border-blue-200 shadow-[0_8px_24px_rgba(59,130,246,0.1)]" 
          : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
      )}
    >
      {matchRank !== undefined && matchRank < 5 && (
        <div className="absolute top-0 right-0 px-2 lg:px-3 py-1 bg-blue-600 text-[9px] lg:text-[10px] font-bold text-white rounded-bl-xl uppercase tracking-widest flex items-center gap-1 shadow-sm">
          <Sparkles className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
          {t.matchScore} #{matchRank + 1}
        </div>
      )}

      <div className="flex justify-between items-start mb-2 lg:mb-3">
        <div className="space-y-0.5 lg:space-y-1">
          <h3 className={cn(
            "font-bold text-base lg:text-lg leading-tight transition-colors",
            isSelected ? "text-blue-700" : "text-slate-900 group-hover:text-blue-600"
          )}>
            {job.title}
          </h3>
          <div className="flex items-center gap-1.5 lg:gap-2">
            <span className="text-xs lg:text-sm font-medium text-slate-500">{job.company}</span>
            <span className="w-1 h-1 rounded-full bg-slate-200" />
            <span className="text-[10px] lg:text-xs font-mono text-blue-600/80 uppercase tracking-wider">{t.categories[job.category] || job.category}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 lg:gap-3 mt-3 lg:mt-4">
        <div className="flex items-center text-[10px] lg:text-xs text-slate-500">
          <MapPin className="w-3 h-3 lg:w-3.5 lg:h-3.5 mr-1 lg:mr-1.5 text-slate-400" />
          {job.location.address.split(',')[0]}
        </div>
        <div className="flex items-center text-[10px] lg:text-xs text-slate-500">
          <DollarSign className="w-3 h-3 lg:w-3.5 lg:h-3.5 mr-1 lg:mr-1.5 text-green-600/70" />
          {job.salary}
        </div>
        <div className="flex items-center text-[9px] lg:text-[10px] text-slate-400 col-span-2 mt-0.5 lg:mt-1">
          <Calendar className="w-2.5 h-2.5 lg:w-3 lg:h-3 mr-1 lg:mr-1.5 text-blue-400" />
          <span className="font-medium uppercase tracking-wider">{t.deadline}:</span>
          <span className="ml-1 lg:ml-1.5 font-bold text-slate-600">{job.deadline}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 lg:gap-1.5 mt-3 lg:mt-5">
        {job.skills.slice(0, 4).map(skill => (
          <span key={skill} className="px-2 lg:px-2.5 py-0.5 lg:py-1 bg-slate-100 text-slate-600 rounded-lg text-[9px] lg:text-[10px] font-semibold border border-slate-200 group-hover:border-slate-300 transition-colors">
            {skill}
          </span>
        ))}
      </div>

      {isSelected && (
        <motion.div 
          layoutId="active-indicator"
          className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"
        />
      )}
    </motion.div>
  );
}
