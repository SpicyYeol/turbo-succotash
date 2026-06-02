import React, { useState } from 'react';
import { Task, PersonaMode } from '../types';
import { Plus, ListTodo, Calendar, Users, Trash2, CheckCircle2, Circle, Clock, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MatrixViewProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onUpdateTaskStatus: (taskId: string, status: 'todo' | 'doing' | 'done') => void;
}

export default function MatrixView({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onUpdateTaskStatus
}: MatrixViewProps) {
  const [filter, setFilter] = useState<PersonaMode | 'all'>('all');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<'personal' | 'work'>('work');
  const [newQuadrant, setNewQuadrant] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4'>('Q1');
  const [newStatus, setNewStatus] = useState<'todo' | 'doing' | 'done'>('todo');

  const handleOpenAdd = (quadrant: 'Q1' | 'Q2' | 'Q3' | 'Q4') => {
    setNewQuadrant(quadrant);
    setNewCategory(filter === 'all' ? 'work' : filter);
    setNewTitle('');
    setNewDesc('');
    setNewStatus('todo');
    setIsAddOpen(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask({
      title: newTitle,
      description: newDesc,
      category: newCategory,
      quadrant: newQuadrant,
      status: newStatus
    });
    setIsAddOpen(false);
  };

  // Filter tasks based on active category
  const filteredTasks = tasks.filter(t => filter === 'all' || t.category === filter);

  const getQuadrantTasks = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4') => {
    return filteredTasks.filter(t => t.quadrant === q);
  };

  return (
    <div className="space-y-8 select-none animate-in fade-in duration-300">
      {/* Category Filter Tabs */}
      <div className="flex justify-center">
        <div className="p-1.5 glass-card rounded-full inline-flex gap-1.5 shadow-sm">
          <button 
            onClick={() => setFilter('all')}
            className={`px-8 py-2 rounded-full font-label-caps text-xs transition-all cursor-pointer ${
              filter === 'all' 
                ? 'bg-primary text-on-primary shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-container-high/40'
            }`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('personal')}
            className={`px-8 py-2 rounded-full font-label-caps text-xs transition-all cursor-pointer ${
              filter === 'personal' 
                ? 'bg-secondary text-on-secondary shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-container-high/40'
            }`}
          >
            Personal
          </button>
          <button 
            onClick={() => setFilter('work')}
            className={`px-8 py-2 rounded-full font-label-caps text-xs transition-all cursor-pointer ${
              filter === 'work' 
                ? 'bg-primary-container text-on-primary shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-container-high/40'
            }`}
          >
            Work
          </button>
        </div>
      </div>

      {/* Axis Labels (Desktop Grid helpers) */}
      <div className="grid grid-cols-2 text-center text-outline/80 font-label-caps text-[10px] uppercase tracking-widest">
        <span>Urgent</span>
        <span>Not Urgent</span>
      </div>

      {/* 2x2 Matrix Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        
        {/* Quadrant 1: Urgent & Important (DO) */}
        <div className="glass-card rounded-2xl p-6 flex flex-col h-[420px] border-l-4 border-l-tertiary shadow-sm relative justify-between overflow-hidden">
          <div className="absolute -right-2 top-10 w-24 h-24 bg-tertiary/5 rounded-full blur-2xl"></div>
          <div>
            <div className="flex justify-between items-center mb-6 z-10 relative">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-tertiary rounded-full"></span>
                <h2 className="title-md text-base font-bold text-on-surface font-sans flex items-center gap-1">
                  Urgent &amp; Important
                </h2>
              </div>
              <span className="text-tertiary font-mono text-[10px] font-bold">Q1 - DO</span>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide pr-1">
              {getQuadrantTasks('Q1').map(t => (
                <div 
                  key={t.id} 
                  className={`border border-outline-variant/30 rounded-xl p-4 shadow-sm relative group transition-all ${
                    t.status === 'done' 
                      ? 'bg-surface-container-low/50 opacity-60' 
                      : 'bg-surface-container-lowest hover:border-primary/40'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <select 
                          value={t.status}
                          onChange={(e) => onUpdateTaskStatus(t.id, e.target.value as any)}
                          className="font-label-caps text-[9px] bg-surface-container-high/60 border-none rounded px-2 py-0.5 text-on-surface-variant cursor-pointer focus:outline-none"
                        >
                          <option value="todo">Todo</option>
                          <option value="doing">Doing</option>
                          <option value="done">Done</option>
                        </select>
                        <span className="text-[10px] text-outline/80 capitalize">{t.category}</span>
                      </div>
                      <h3 className={`text-sm font-semibold ${t.status === 'done' ? 'line-through text-outline' : 'text-on-surface'}`}>
                        {t.title}
                      </h3>
                      {t.description && <p className="text-xs text-outline leading-relaxed">{t.description}</p>}
                    </div>
                    <button 
                      onClick={() => onDeleteTask(t.id)}
                      className="text-outline/40 hover:text-error transition-colors p-1"
                      title="Delete activity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => handleOpenAdd('Q1')}
            className="absolute bottom-4 right-4 w-10 h-10 bg-tertiary text-on-tertiary rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Quadrant 2: Not Urgent & Important (SCHEDULE) */}
        <div className="glass-card rounded-2xl p-6 flex flex-col h-[420px] border-l-4 border-l-secondary shadow-sm relative justify-between overflow-hidden">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                <h2 className="title-md text-base font-bold text-on-surface font-sans">
                  Not Urgent &amp; Important
                </h2>
              </div>
              <span className="text-secondary font-mono text-[10px] font-bold">Q2 - SCHEDULE</span>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide pr-1">
              {getQuadrantTasks('Q2').map(t => (
                <div 
                  key={t.id} 
                  className={`border border-outline-variant/30 rounded-xl p-4 shadow-sm relative group transition-all ${
                    t.status === 'done' 
                      ? 'bg-surface-container-low/50 opacity-60' 
                      : 'bg-surface-container-lowest hover:border-secondary/40'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <select 
                          value={t.status}
                          onChange={(e) => onUpdateTaskStatus(t.id, e.target.value as any)}
                          className="font-label-caps text-[9px] bg-secondary-container/20 border-none rounded px-2 py-0.5 text-on-secondary-container cursor-pointer focus:outline-none"
                        >
                          <option value="todo">Todo</option>
                          <option value="doing">Doing</option>
                          <option value="done">Done</option>
                        </select>
                        <span className="text-[10px] text-outline/80 capitalize">{t.category}</span>
                      </div>
                      <h3 className={`text-sm font-semibold ${t.status === 'done' ? 'line-through text-outline' : 'text-on-surface'}`}>
                        {t.title}
                      </h3>
                      {t.description && <p className="text-xs text-outline leading-relaxed">{t.description}</p>}
                    </div>
                    <button 
                      onClick={() => onDeleteTask(t.id)}
                      className="text-outline/40 hover:text-error transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => handleOpenAdd('Q2')}
            className="absolute bottom-4 right-4 w-10 h-10 bg-secondary text-on-secondary rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Quadrant 3: Urgent & Not Important (DELEGATE) */}
        <div className="glass-card rounded-2xl p-6 flex flex-col h-[420px] border-l-4 border-l-primary-container shadow-sm relative justify-between overflow-hidden">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                <h2 className="title-md text-base font-bold text-on-surface font-sans">
                  Urgent &amp; Not Important
                </h2>
              </div>
              <span className="text-primary font-mono text-[10px] font-bold">Q3 - DELEGATE</span>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide pr-1">
              {getQuadrantTasks('Q3').map(t => (
                <div 
                  key={t.id} 
                  className={`border border-outline-variant/30 rounded-xl p-4 shadow-sm relative group transition-all ${
                    t.status === 'done' 
                      ? 'bg-surface-container-low/50 opacity-60' 
                      : 'bg-surface-container-lowest hover:border-primary/40'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <select 
                          value={t.status}
                          onChange={(e) => onUpdateTaskStatus(t.id, e.target.value as any)}
                          className="font-label-caps text-[9px] bg-primary-container/20 border-none rounded px-2 py-0.5 text-on-primary-container cursor-pointer focus:outline-none"
                        >
                          <option value="todo">Todo</option>
                          <option value="doing">Doing</option>
                          <option value="done">Done</option>
                        </select>
                        <span className="text-[10px] text-outline/80 capitalize">{t.category}</span>
                      </div>
                      <h3 className={`text-sm font-semibold ${t.status === 'done' ? 'line-through text-outline' : 'text-on-surface'}`}>
                        {t.title}
                      </h3>
                      {t.description && <p className="text-xs text-outline leading-relaxed">{t.description}</p>}
                    </div>
                    <button 
                      onClick={() => onDeleteTask(t.id)}
                      className="text-outline/40 hover:text-error transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => handleOpenAdd('Q3')}
            className="absolute bottom-4 right-4 w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Quadrant 4: Not Urgent & Not Important (ELIMINATE) */}
        <div className="glass-card rounded-2xl p-6 flex flex-col h-[420px] border-l-4 border-l-outline shadow-sm relative justify-between overflow-hidden">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-outline rounded-full"></span>
                <h2 className="title-md text-base font-bold text-on-surface font-sans">
                  Not Urgent &amp; Not Important
                </h2>
              </div>
              <span className="text-outline font-mono text-[10px] font-bold">Q4 - ELIMINATE</span>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide pr-1">
              {getQuadrantTasks('Q4').map(t => (
                <div 
                  key={t.id} 
                  className={`border border-outline-variant/30 rounded-xl p-4 shadow-sm relative group transition-all ${
                    t.status === 'done' 
                      ? 'bg-surface-container-low/50 opacity-60' 
                      : 'bg-surface-container-lowest hover:border-outline/45'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <select 
                          value={t.status}
                          onChange={(e) => onUpdateTaskStatus(t.id, e.target.value as any)}
                          className="font-label-caps text-[9px] bg-surface-container-high/60 border-none rounded px-2 py-0.5 text-on-surface-variant cursor-pointer focus:outline-none"
                        >
                          <option value="todo">Todo</option>
                          <option value="doing">Doing</option>
                          <option value="done">Done</option>
                        </select>
                        <span className="text-[10px] text-outline/80 capitalize">{t.category}</span>
                      </div>
                      <h3 className={`text-sm font-semibold ${t.status === 'done' ? 'line-through text-outline' : 'text-on-surface'}`}>
                        {t.title}
                      </h3>
                      {t.description && <p className="text-xs text-outline leading-relaxed">{t.description}</p>}
                    </div>
                    <button 
                      onClick={() => onDeleteTask(t.id)}
                      className="text-outline/40 hover:text-error transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => handleOpenAdd('Q4')}
            className="absolute bottom-4 right-4 w-10 h-10 bg-outline text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer z-10"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Task Creation Dialog Overlay */}
      <AnimatePresence>
        {isAddOpen && (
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
              className="bg-surface-container-lowest max-w-md w-full rounded-2xl shadow-2xl p-8 border border-outline-variant/30 space-y-6 relative"
            >
              <button 
                onClick={() => setIsAddOpen(false)}
                className="absolute top-4 right-4 text-outline hover:text-on-surface text-sm font-bold cursor-pointer"
              >
                Close
              </button>

              <div className="space-y-1">
                <h3 className="text-xl font-bold tracking-tight">Create Matrix Task</h3>
                <p className="text-xs text-outline">Pre-assigned to Quadrant {newQuadrant}</p>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                {/* Title */}
                <div className="space-y-1">
                  <label htmlFor="task_title" className="text-xs font-semibold text-outline uppercase block">Task Name</label>
                  <input 
                    id="task_title"
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="E.g., Complete research file"
                    required
                    className="w-full h-12 px-4 rounded-xl border border-outline-variant/60 focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent outline-none text-sm"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label htmlFor="task_desc" className="text-xs font-semibold text-outline uppercase block">Description (Optional)</label>
                  <input 
                    id="task_desc"
                    type="text" 
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="E.g., Need to send to HR department"
                    className="w-full h-12 px-4 rounded-xl border border-outline-variant/60 focus:ring-2 focus:ring-primary focus:border-transparent bg-transparent outline-none text-sm"
                  />
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="task_cat" className="text-xs font-semibold text-outline uppercase block">Category</label>
                    <select
                      id="task_cat"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full h-12 px-3 rounded-xl border border-outline-variant/60 focus:ring-2 focus:ring-primary bg-transparent text-sm cursor-pointer focus:outline-none"
                    >
                      <option value="work">Work</option>
                      <option value="personal">Personal</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="task_status" className="text-xs font-semibold text-outline uppercase block">Status</label>
                    <select
                      id="task_status"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as any)}
                      className="w-full h-12 px-3 rounded-xl border border-outline-variant/60 focus:ring-2 focus:ring-primary bg-transparent text-sm cursor-pointer focus:outline-none"
                    >
                      <option value="todo">Todo</option>
                      <option value="doing">Doing</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full h-14 bg-primary text-on-primary rounded-xl font-semibold shadow-md active:scale-95 transition-all text-sm cursor-pointer"
                >
                  Create Activity &amp; Sync
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
