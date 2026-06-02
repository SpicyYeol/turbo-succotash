import React, { useState, useEffect } from 'react';
import { Task, User, ViewState, PersonaMode } from '../types';
import { Sparkles, Flame, Play, ChevronRight, CheckCircle2, Circle, Clock, Grid, Volume2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardViewProps {
  user: User;
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onSetView: (view: ViewState) => void;
  persona: PersonaMode;
  onTogglePersona: (persona: PersonaMode) => void;
  onUpdateUserFeeling: (feeling: 'good' | 'neutral' | 'poor') => void;
}

export default function DashboardView({
  user,
  tasks,
  onToggleTask,
  onSetView,
  persona,
  onTogglePersona,
  onUpdateUserFeeling
}: DashboardViewProps) {
  // Focus Mode Timer State
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerActive(false);
      alert("Focus session complete! Take a well-earned break.");
      setTimerSeconds(25 * 60);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, timerSeconds]);

  const toggleTimer = () => setTimerActive(!timerActive);
  const resetTimer = () => {
    setTimerActive(false);
    setTimerSeconds(25 * 60);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  // Filter tasks based on persona and status
  const currentTasks = tasks.filter(t => t.category === persona);
  const todoTasks = currentTasks.filter(t => t.status !== 'done');
  
  // Get Q1, Q2, Q3, Q4 task counts for the current persona
  const getCount = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4') => {
    return currentTasks.filter(t => t.quadrant === q && t.status !== 'done').length;
  };

  // Top 3 Urgent Tasks (Q1 Todo tasks)
  const urgentTasks = tasks
    .filter(t => t.quadrant === 'Q1' && t.status !== 'done')
    .slice(0, 3);

  return (
    <div className="space-y-8 select-none">
      {/* User Greeting & Persona Toggle */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in fade-in duration-300">
        <div className="space-y-1">
          <p className="font-label-caps text-xs text-outline uppercase tracking-widest">Welcome Back</p>
          <h2 className="text-3xl font-bold text-on-surface font-sans">Hello, {user.name}!</h2>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          {/* Persona Switcher Control */}
          <div className="bg-surface-container rounded-full p-1 flex items-center shadow-inner">
            <button 
              onClick={() => onTogglePersona('personal')}
              className={`px-6 py-2 rounded-full font-label-caps text-xs transition-all duration-300 ${
                persona === 'personal' 
                  ? 'bg-secondary text-on-secondary shadow-sm' 
                  : 'bg-transparent text-outline hover:text-on-surface'
              }`}
            >
              Personal
            </button>
            <button 
              onClick={() => onTogglePersona('work')}
              className={`px-6 py-2 rounded-full font-label-caps text-xs transition-all duration-300 ${
                persona === 'work' 
                  ? 'bg-primary text-on-primary shadow-sm' 
                  : 'bg-transparent text-outline hover:text-on-surface'
              }`}
            >
              Work
            </button>
          </div>

          {/* Streak Status Widget */}
          <div className="glass-card rounded-xl px-4 py-2 flex items-center gap-4 border border-outline-variant/35">
            <div className="flex items-center gap-1.5 text-primary">
              <Flame className="w-5 h-5 fill-current" />
              <span className="font-semibold text-sm">{user.streak} Day Streak</span>
            </div>
            <div className="h-6 w-px bg-outline-variant/50"></div>
            <div className="flex items-center gap-1">
              <select 
                value={user.feeling}
                onChange={(e) => onUpdateUserFeeling(e.target.value as any)}
                className="bg-transparent border-none focus:ring-0 font-sans text-xs font-semibold p-0 cursor-pointer text-on-surface-variant focus:outline-none"
              >
                <option value="good">Feeling Good</option>
                <option value="neutral">Feeling Average</option>
                <option value="poor">Feeling Tired</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Task (AI Prediction Card) */}
      <section className="relative group">
        <div className={`absolute -inset-1 blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000 ${
          persona === 'work' ? 'bg-primary-container' : 'bg-secondary'
        }`}></div>
        
        <div className="glass-card rounded-2xl p-6 md:p-8 ai-aura border-2 border-primary/10 flex flex-col md:flex-row gap-8 items-stretch relative overflow-hidden">
          <div className="flex-1 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary-fixed text-primary px-3 py-1 rounded-full font-label-caps text-[10px] uppercase font-bold tracking-wider">
                  AI Suggestion
                </span>
                <span className="text-secondary font-semibold text-xs flex items-center gap-1">
                  <Sparkles className="w-4 h-4 fill-current animate-pulse" />
                  95% Success Probability
                </span>
              </div>
              <h3 className="text-2xl font-bold text-on-surface font-sans leading-tight">
                Finalize Quarterly Analysis Report
              </h3>
              <p className="text-on-surface-variant font-body-lg text-sm leading-relaxed max-w-2xl">
                Based on your peak focus levels between 9:00 AM and 11:00 AM and your recent progress in the Analytics workspace, now is the optimal time to tackle this deep-work task.
              </p>
            </div>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                onClick={() => { setIsFocusMode(true); setTimerActive(true); }}
                className="bg-primary text-on-primary px-8 py-3 rounded-xl font-semibold shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Start Focus Mode</span>
                <Play className="w-4 h-4 fill-current" />
              </button>
              <button className="bg-surface-container-high/40 border border-outline-variant/50 text-on-surface-variant px-6 py-3 rounded-xl font-semibold hover:bg-surface-container-high/80 transition-colors">
                Reschedule
              </button>
            </div>
          </div>

          <div className="w-full md:w-64 h-48 md:h-auto rounded-xl overflow-hidden relative shrink-0">
            <img 
              alt="Translucent minimal crystal prism" 
              className="w-full h-full object-cover rounded-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhSbeT30_631_0sXWWnioZz3kEuFF3UsucP71AjPY3pqEdCLQ6O9VytPs17_S3pp8JDABMePIkbD4My3u6GDwY5EIb3YiUzOzQ71ZfSgo2GZcjr3sZZgpZo5K42S8LKqnbLTQD0FVf2ZsOvPDkiKPbPFP_y9trG7M83mw3S7_PZLnBpew0SsC2PH0aJydinIybEhpl4MtvciJtE-tWP_h2-cDgNnas-VNTmK-2QOcs_goN6shWBriCwhtKgLatC1rkupdACr1uowfm"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Urgent Tasks & Priority Matrix Preview (Bento Grid) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top 3 Urgent Tasks */}
        <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-bold flex items-center gap-2 text-on-surface">
                <span className="w-2 h-2 bg-error rounded-full animate-ping"></span>
                Top Urgent Tasks Checkpoint
              </h4>
              <button 
                onClick={() => onSetView('matrix')}
                className="text-primary font-bold text-xs hover:underline cursor-pointer"
              >
                View Eisenhower Matrix
              </button>
            </div>
            
            <div className="space-y-3">
              {urgentTasks.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <p className="text-outline text-sm">Perfect! No urgent tasks waiting.</p>
                  <button 
                    onClick={() => onSetView('matrix')}
                    className="text-primary font-semibold text-xs hover:underline"
                  >
                    Add a task now
                  </button>
                </div>
              ) : (
                urgentTasks.map((t) => (
                  <div 
                    key={t.id}
                    className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex items-center gap-4 hover:border-primary/40 transition-all cursor-pointer group"
                    onClick={() => onToggleTask(t.id)}
                  >
                    <button className="text-outline group-hover:text-primary transition-colors">
                      {t.status === 'done' ? (
                        <CheckCircle2 className="w-5 h-5 text-secondary" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${t.status === 'done' ? 'line-through text-outline' : 'text-on-surface'}`}>
                        {t.title}
                      </p>
                      <p className="text-xs text-outline truncate">
                        {t.description || `${t.category.toUpperCase()} • Quadrant ${t.quadrant}`}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-outline/40 group-hover:text-primary transition-colors" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Priority Matrix Bento Preview */}
        <div className="lg:col-span-5 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-bold text-on-surface">Priority Matrix Preview</h4>
              <Grid className="w-5 h-5 text-outline" />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => onSetView('matrix')}
                className="bg-error/5 rounded-xl border border-error/20 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-error/10 transition-colors"
              >
                <span className="font-label-caps text-[10px] text-error mb-2 uppercase font-bold tracking-wider">DO NOW</span>
                <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center font-bold text-error">
                  {getCount('Q1')}
                </div>
              </div>

              <div 
                onClick={() => onSetView('matrix')}
                className="bg-primary/5 rounded-xl border border-primary/20 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary/10 transition-colors"
              >
                <span className="font-label-caps text-[10px] text-primary mb-2 uppercase font-bold tracking-wider">SCHEDULE</span>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {getCount('Q2')}
                </div>
              </div>

              <div 
                onClick={() => onSetView('matrix')}
                className="bg-secondary/5 rounded-xl border border-secondary/20 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-secondary/10 transition-colors"
              >
                <span className="font-label-caps text-[10px] text-secondary mb-2 uppercase font-bold tracking-wider">DELEGATE</span>
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center font-bold text-secondary">
                  {getCount('Q3')}
                </div>
              </div>

              <div 
                onClick={() => onSetView('matrix')}
                className="bg-outline/5 rounded-xl border border-outline/20 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-outline/10 transition-colors"
              >
                <span className="font-label-caps text-[10px] text-outline mb-2 uppercase font-bold tracking-wider">ELIMINATE</span>
                <div className="w-10 h-10 rounded-full bg-outline/10 flex items-center justify-center font-bold text-outline">
                  {getCount('Q4')}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onSetView('matrix')}
            className="mt-6 w-full py-3 border border-outline-variant/60 rounded-xl font-label-caps text-xs text-on-surface-variant hover:bg-surface-container-high/40 transition-colors cursor-pointer block text-center"
          >
            Expand Matrix View
          </button>
        </div>
      </section>

      {/* Focus Timer Modal Overlay */}
      <AnimatePresence>
        {isFocusMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-surface-container-lowest max-w-md w-full rounded-2xl shadow-2xl p-8 border border-outline-variant/30 text-center space-y-6 relative"
            >
              {/* Animated focal waves */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-primary/10 animate-ping duration-3000"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-primary/5 animate-ping duration-10000"></div>
              </div>

              {/* Close Button / Suppress focus */}
              <button 
                onClick={() => { setIsFocusMode(false); setTimerActive(false); }}
                className="absolute top-4 right-4 text-outline hover:text-on-surface text-sm font-semibold cursor-pointer"
              >
                Quit Focus
              </button>

              <div className="space-y-2">
                <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-sans">Active Focus Mode</h3>
                <p className="text-outline text-xs">Deep Work: Finalize Quarterly Analysis Report</p>
              </div>

              {/* Huge Timer */}
              <div className="text-6xl font-extrabold font-mono tracking-wider text-primary py-4">
                {formatTime(timerSeconds)}
              </div>

              {/* Micro-interaction features */}
              <div className="flex justify-center items-center gap-4 py-2 text-xs text-outline">
                <span className="flex items-center gap-1">
                  <Volume2 className="w-4 h-4" /> Binaural Waves
                </span>
                <span>•</span>
                <span>Block distracting notifications active</span>
              </div>

              {/* Control Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={toggleTimer}
                  className="py-4 rounded-xl bg-primary text-on-primary font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer active:scale-95"
                >
                  {timerActive ? 'Pause Session' : 'Resume Session'}
                </button>
                <button 
                  onClick={resetTimer}
                  className="py-4 rounded-xl border border-outline-variant text-on-surface-variant font-semibold hover:bg-surface-container-high/40 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
