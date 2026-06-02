import React from 'react';
import { User, Task } from '../types';
import { UserCheck, Flame, ListChecks, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileViewProps {
  user: User;
  tasks: Task[];
  onUpdateUserName: (name: string) => void;
  onResetTasks: () => void;
}

export default function ProfileView({ user, tasks, onUpdateUserName, onResetTasks }: ProfileViewProps) {
  const completedCount = tasks.filter(t => t.status === 'done').length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Group tasks by quadrant for stats
  const getQuadrantCompletion = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4') => {
    const quadTasks = tasks.filter(t => t.quadrant === q);
    const completed = quadTasks.filter(t => t.status === 'done').length;
    return {
      completed,
      total: quadTasks.length,
      rate: quadTasks.length > 0 ? Math.round((completed / quadTasks.length) * 100) : 0
    };
  };

  const q1Stats = getQuadrantCompletion('Q1');
  const q2Stats = getQuadrantCompletion('Q2');
  const q3Stats = getQuadrantCompletion('Q3');
  const q4Stats = getQuadrantCompletion('Q4');

  return (
    <div className="space-y-8 select-none max-w-2xl mx-auto animate-in fade-in duration-300">
      {/* Header Info */}
      <section className="text-center space-y-3">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full bg-primary-container overflow-hidden border-2 border-primary/20">
            <img 
              alt="Professional Headshot Avatar" 
              className="w-full h-full object-cover"
              src={user.avatarUrl}
            />
          </div>
          <span className="absolute bottom-1 right-1 bg-secondary text-on-secondary p-1 rounded-full text-xs">
            <Sparkles className="w-3.5 h-3.5 fill-current animate-pulse" />
          </span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-on-surface">{user.name}</h2>
          <p className="text-outline text-xs">{user.email}</p>
        </div>
      </section>

      {/* Stats Bento */}
      <section className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 text-center space-y-1">
          <Flame className="w-6 h-6 text-primary mx-auto fill-current" />
          <p className="text-2xl font-bold text-on-surface">{user.streak} Days</p>
          <p className="text-outline text-[10px] uppercase font-bold tracking-wider">Active Streak</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 text-center space-y-1">
          <ListChecks className="w-6 h-6 text-secondary mx-auto" />
          <p className="text-2xl font-bold text-on-surface">
            {completedCount}/{totalCount}
          </p>
          <p className="text-outline text-[10px] uppercase font-bold tracking-wider">Completed Tasks</p>
        </div>
      </section>

      {/* Edit Information Form */}
      <section className="glass-card rounded-2xl p-6 border border-outline-variant/20 space-y-4">
        <h4 className="text-sm font-bold text-on-surface flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-primary" />
          Configure Bio Sanctuary
        </h4>
        <div className="space-y-2">
          <label htmlFor="user_nickname" className="text-xs font-semibold text-outline uppercase block">User Nickname</label>
          <input 
            id="user_nickname"
            type="text" 
            value={user.name}
            onChange={(e) => onUpdateUserName(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-outline-variant/60 focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent outline-none text-sm transition-all"
            placeholder="Introduce your focus persona"
          />
          <p className="text-[10px] text-outline">Updates your greeting dynamically on the primary interface dashboard.</p>
        </div>
      </section>

      {/* Cognitive Quadrant Split Charts */}
      <section className="glass-card rounded-2xl p-6 border border-outline-variant/20 space-y-4">
        <h4 className="text-sm font-bold text-on-surface flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-secondary" />
          Quadrant Resolution Rates
        </h4>
        <div className="space-y-4">
          {/* Q1 progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
              <span>Do Now (Q1)</span>
              <span>{q1Stats.rate}% ({q1Stats.completed}/{q1Stats.total})</span>
            </div>
            <div className="h-2 bg-surface-container/60 rounded-full overflow-hidden">
              <div className="h-full bg-tertiary rounded-full transition-all duration-500" style={{ width: `${q1Stats.rate}%` }}></div>
            </div>
          </div>

          {/* Q2 progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
              <span>Schedule (Q2)</span>
              <span>{q2Stats.rate}% ({q2Stats.completed}/{q2Stats.total})</span>
            </div>
            <div className="h-2 bg-surface-container/60 rounded-full overflow-hidden">
              <div className="h-full bg-secondary rounded-full transition-all duration-500" style={{ width: `${q2Stats.rate}%` }}></div>
            </div>
          </div>

          {/* Q3 progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
              <span>Delegate (Q3)</span>
              <span>{q3Stats.rate}% ({q3Stats.completed}/{q3Stats.total})</span>
            </div>
            <div className="h-2 bg-surface-container/60 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${q3Stats.rate}%` }}></div>
            </div>
          </div>

          {/* Q4 progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
              <span>Eliminate (Q4)</span>
              <span>{q4Stats.rate}% ({q4Stats.completed}/{q4Stats.total})</span>
            </div>
            <div className="h-2 bg-surface-container/60 rounded-full overflow-hidden">
              <div className="h-full bg-outline rounded-full transition-all duration-500" style={{ width: `${q4Stats.rate}%` }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Reset options */}
      <section className="flex justify-center">
        <button 
          onClick={onResetTasks}
          className="flex items-center gap-1.5 px-6 py-2 rounded-xl text-xs text-error font-medium hover:bg-error/10 border border-error/20 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reset to screenshot presets
        </button>
      </section>
    </div>
  );
}
