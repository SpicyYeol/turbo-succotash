import React, { useState } from 'react';
import { Task, ViewState } from '../types';
import { Calendar, ChevronLeft, ChevronRight, Sparkles, Clock, Zap, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarViewProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id'>) => void;
}

export default function CalendarView({ tasks, onAddTask }: CalendarViewProps) {
  const [viewMode, setViewMode] = useState<'week' | 'month' | 'day'>('week');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [syncedAlTask, setSyncedAlTask] = useState(false);

  // Time Rows representation
  const hourSlots = [
    { label: '09 AM', value: 9 },
    { label: '10 AM', value: 10 },
    { label: '11 AM', value: 11 },
    { label: '12 PM', value: 12 },
    { label: '01 PM', value: 13 },
    { label: '02 PM', value: 14 },
    { label: '03 PM', value: 15 },
    { label: '04 PM', value: 16 },
    { label: '05 PM', value: 17 },
    { label: '06 PM', value: 18 }
  ];

  const handleAcceptSync = () => {
    onAddTask({
      title: 'Deep Work (AI recommended)',
      description: 'AI recommendation: Boost quarterly goals during peak cognitive performance.',
      category: 'work',
      quadrant: 'Q2',
      status: 'doing',
      timeSlot: {
        dayOfWeek: 2, // Tue
        startTime: '14:00',
        endTime: '15:30'
      }
    });
    setSyncedAlTask(true);
    setIsSheetOpen(false);
  };

  return (
    <div className="space-y-8 select-none animate-in fade-in duration-300">
      {/* View Switcher & Date Anchor Navigation */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-2xl font-bold font-sans text-on-surface">October 2023</h2>
          <div className="flex bg-surface-container p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('week')}
              className={`px-4 py-1.5 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                viewMode === 'week' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              Week
            </button>
            <button 
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                viewMode === 'month' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              Month
            </button>
            <button 
              onClick={() => setViewMode('day')}
              className={`px-4 py-1.5 rounded-lg font-semibold text-xs transition-all cursor-pointer ${
                viewMode === 'day' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              Day
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant hover:bg-white transition-colors cursor-pointer">
            <ChevronLeft className="w-5 h-5 text-on-surface-variant" />
          </button>
          <button className="px-6 py-2 rounded-full bg-primary text-on-primary font-semibold hover:opacity-90 transition-opacity cursor-pointer">
            Today
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant hover:bg-white transition-colors cursor-pointer">
            <ChevronRight className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
      </section>

      {/* Weekly Timeline view container */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-outline-variant/30 bg-surface-container-low/50 text-center">
          <div className="h-14 border-r border-outline-variant/20"></div>
          
          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20">
            <span className="font-label-caps text-[10px] text-outline">MON</span>
            <span className="font-bold text-sm">16</span>
          </div>

          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20 bg-primary-fixed/20 relative">
            <span className="font-label-caps text-[10px] text-primary">TUE</span>
            <span className="font-bold text-sm text-primary">17</span>
            <div className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full"></div>
          </div>

          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20">
            <span className="font-label-caps text-[10px] text-outline">WED</span>
            <span className="font-bold text-sm">18</span>
          </div>

          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20">
            <span className="font-label-caps text-[10px] text-outline">THU</span>
            <span className="font-bold text-sm">19</span>
          </div>

          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20">
            <span className="font-label-caps text-[10px] text-outline">FRI</span>
            <span className="font-bold text-sm">20</span>
          </div>

          <div className="flex flex-col items-center justify-center h-14 border-r border-outline-variant/20">
            <span className="font-label-caps text-[10px] text-outline">SAT</span>
            <span className="font-bold text-sm">21</span>
          </div>

          <div className="flex flex-col items-center justify-center h-14">
            <span className="font-label-caps text-[10px] text-outline">SUN</span>
            <span className="font-bold text-sm">22</span>
          </div>
        </div>

        {/* Hour Rows Grid view */}
        <div className="relative overflow-y-auto max-h-[500px] custom-scrollbar">
          <div className="grid grid-cols-[60px_repeat(7,1fr)] relative">
            {/* Vertical grid lines */}
            <div className="absolute inset-0 grid grid-cols-[60px_repeat(7,1fr)] pointer-events-none">
              <div className="border-r border-outline-variant/20"></div>
              <div className="border-r border-outline-variant/20"></div>
              <div className="border-r border-outline-variant/25"></div>
              <div className="border-r border-outline-variant/20"></div>
              <div className="border-r border-outline-variant/20"></div>
              <div className="border-r border-outline-variant/20"></div>
              <div className="border-r border-outline-variant/20"></div>
              <div></div>
            </div>

            {/* Time Slot hourly grids */}
            {hourSlots.map((slot) => (
              <React.Fragment key={slot.value}>
                {/* Time Indicator column */}
                <div className="h-20 flex items-start justify-center pt-2 font-label-caps text-[10px] text-outline border-b border-outline-variant/10">
                  {slot.label}
                </div>

                {/* Day block columns */}
                <div className="h-20 border-b border-outline-variant/10 col-span-7 relative">
                  
                  {/* Task 1: Project Alpha Review (Tue 17 at 10 AM) */}
                  {slot.value === 10 && (
                    <div className="absolute top-2 left-[14.28%] w-[13%] h-[150%] bg-primary text-on-primary rounded-xl p-3 z-10 shadow-md">
                      <p className="font-label-caps text-[9px] text-primary-fixed/80">10:00 - 11:30</p>
                      <p className="text-xs font-bold truncate">Project Alpha Review</p>
                    </div>
                  )}

                  {/* Task 2: Lunch Break (Wed 18 at 12 PM) */}
                  {slot.value === 12 && (
                    <div className="absolute top-2 left-[28.56%] w-[13%] h-[120%] bg-secondary-container text-on-secondary-container rounded-xl p-3 z-10">
                      <p className="text-xs font-bold truncate">Lunch Break</p>
                    </div>
                  )}

                  {/* AI Recommendation Slot (Tuesday 17 at 2:00 PM) */}
                  {slot.value === 14 && (
                    <>
                      {syncedAlTask ? (
                        <div className="absolute top-2 left-[14.28%] w-[13%] h-[150%] bg-secondary text-on-secondary rounded-xl p-3 z-20 shadow-md flex flex-col justify-between">
                          <div>
                            <span className="font-label-caps text-[9px] bg-secondary-container/20 text-secondary-container px-2 py-0.5 rounded-full">Synced</span>
                            <p className="text-xs font-bold truncate mt-1">Deep Work (AI)</p>
                          </div>
                        </div>
                      ) : (
                        <div 
                          onClick={() => setIsSheetOpen(true)}
                          className="absolute top-2 left-[14.28%] w-[13%] h-[150%] border-2 border-dashed border-primary/40 bg-primary/5 rounded-xl p-3 z-20 cursor-pointer hover:bg-primary/10 transition-all ai-aura group focus:outline-none"
                        >
                          <div className="flex items-center gap-1 mb-1">
                            <Sparkles className="w-3.5 h-3.5 text-primary fill-current" />
                            <span className="text-[9px] font-bold text-primary uppercase tracking-wide">AI Insight</span>
                          </div>
                          <p className="text-[10px] font-semibold text-primary leading-tight">Recommended: Deep Work</p>
                          <p className="text-[8px] text-outline mt-1 block">Click to reveal details</p>
                        </div>
                      )}
                    </>
                  )}

                  {/* Task 3: Study Session (Mon 16 at 4 PM) */}
                  {slot.value === 16 && (
                    <div className="absolute top-2 left-0 w-[13%] h-[150%] bg-surface-container-highest border-l-4 border-tertiary rounded-xl p-3 z-10 shadow-sm text-on-background">
                      <p className="text-xs font-bold truncate">Study Session</p>
                      <p className="font-label-caps text-[9px] text-outline">Math 101</p>
                    </div>
                  )}

                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation Bottom Sheet Slide-up Panel */}
      <AnimatePresence>
        {isSheetOpen && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center pointer-events-none">
            {/* Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSheetOpen(false)}
              className="absolute inset-0 bg-black/30 pointer-events-auto"
            />

            {/* Bottom Sheet Box */}
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-lg glass-card rounded-t-[32px] p-8 pointer-events-auto shadow-2xl space-y-6"
            >
              {/* Drag Handle element */}
              <div className="w-12 h-1.5 bg-outline-variant/60 rounded-full mx-auto"></div>

              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Sparkles className="w-6 h-6 fill-current animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-on-surface">Deep Work Recommendation</h3>
                  <p className="text-xs text-outline mt-0.5">Stunny's AI analyzed your focus patterns.</p>
                </div>
              </div>

              {/* Prediction details */}
              <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-label-caps text-outline uppercase tracking-widest font-bold">Prediction</span>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[10px] font-bold">94% MATCH</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">
                  "Based on your sleep quality and morning output, your peak cognitive window is at <strong>2:00 PM</strong> today. We suggest blocking 1.5 hours for high-intensity tasks."
                </p>
                <div className="flex flex-wrap items-center gap-4 py-3 border-t border-outline-variant/10 text-xs">
                  <div className="flex items-center gap-1.5 text-primary">
                    <Clock className="w-4 h-4" />
                    <span>14:00 - 15:30</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-secondary">
                    <Zap className="w-4 h-4 fill-current" />
                    <span>High Energy Mode</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsSheetOpen(false)}
                  className="py-4 rounded-xl border border-outline-variant text-on-surface-variant font-semibold hover:bg-surface-container-high/40 transition-colors cursor-pointer"
                >
                  Decline
                </button>
                <button 
                  onClick={handleAcceptSync}
                  className="py-4 rounded-xl bg-primary text-on-primary font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer active:scale-95"
                >
                  Accept &amp; Sync
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
