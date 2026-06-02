import React, { useState, useEffect } from 'react';
import { Task, User, ViewState, PersonaMode } from './types';
import { INITIAL_USER, INITIAL_TASKS } from './data/initialData';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import MatrixView from './components/MatrixView';
import CalendarView from './components/CalendarView';
import ProfileView from './components/ProfileView';

// Lucide icon imports
import { 
  Compass, 
  Layers, 
  Calendar as CalendarIcon, 
  User as UserIcon,
  LogOut,
  Bell
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('stunny_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('stunny_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [persona, setPersona] = useState<PersonaMode>(() => {
    const saved = localStorage.getItem('stunny_persona');
    return (saved as PersonaMode) || 'work';
  });

  // Save state to localStorage whenever modified
  useEffect(() => {
    localStorage.setItem('stunny_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('stunny_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('stunny_persona', persona);
  }, [persona]);

  // Adjust theme context class dynamically on document element
  useEffect(() => {
    if (persona === 'work') {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('--primary-accent', '#3525cd');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('--primary-accent', '#006a61');
    }
  }, [persona]);

  const handleLogin = (email: string) => {
    let namePrf = email.split('@')[0];
    namePrf = namePrf.charAt(0).toUpperCase() + namePrf.slice(1);
    setUser(prev => ({ ...prev, name: namePrf, email }));
    setView('home');
  };

  const handleLogout = () => {
    setView('login');
  };

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: `task_${Date.now()}`
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'done' ? 'todo' : 'done';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const handleUpdateTaskStatus = (taskId: string, status: 'todo' | 'doing' | 'done') => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, status };
      }
      return t;
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleUpdateUserName = (name: string) => {
    setUser(prev => ({ ...prev, name }));
  };

  const handleUpdateUserFeeling = (feeling: 'good' | 'neutral' | 'poor') => {
    setUser(prev => ({ ...prev, feeling }));
  };

  const handleResetTasks = () => {
    setTasks(INITIAL_TASKS);
    setUser(prev => ({ ...prev, name: 'Stitch' }));
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${persona === 'personal' ? 'dark bg-slate-950 text-slate-100' : 'bg-background text-on-background'}`}>
      
      {/* Top App Bar Header: Hidden on Login screen */}
      {view !== 'login' && (
        <header className="fixed top-0 w-full h-16 z-50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b border-outline-variant/20 dark:border-white/10 flex items-center justify-between px-6 md:px-12 select-none">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setView('home')}>
            <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">
              S
            </span>
            <span className="font-bold text-lg text-primary tracking-tight font-sans">
              Stunny
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex gap-6 items-center">
              <button 
                onClick={() => setView('home')}
                className={`font-label-caps text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  view === 'home' 
                    ? 'text-primary bg-primary-fixed/40 font-semibold' 
                    : 'text-on-surface-variant hover:bg-surface-container-high/40'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => setView('matrix')}
                className={`font-label-caps text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  view === 'matrix' 
                    ? 'text-primary bg-primary-fixed/40 font-semibold' 
                    : 'text-on-surface-variant hover:bg-surface-container-high/40'
                }`}
              >
                Matrix
              </button>
              <button 
                onClick={() => setView('calendar')}
                className={`font-label-caps text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  view === 'calendar' 
                    ? 'text-primary bg-primary-fixed/40 font-semibold' 
                    : 'text-on-surface-variant hover:bg-surface-container-high/40'
                }`}
              >
                Calendar
              </button>
              <button 
                onClick={() => setView('profile')}
                className={`font-label-caps text-xs px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  view === 'profile' 
                    ? 'text-primary bg-primary-fixed/40 font-semibold' 
                    : 'text-on-surface-variant hover:bg-surface-container-high/40'
                }`}
              >
                Profile
              </button>
            </div>

            {/* Notification alert / Logout */}
            <button className="p-2 rounded-full hover:bg-surface-container-high/60 transition-colors cursor-pointer">
              <Bell className="w-5 h-5 text-on-surface-variant" />
            </button>

            <button 
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-error/10 text-outline hover:text-error transition-all cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}

      {/* Main View Area Routing render */}
      <div className={view !== 'login' ? 'pt-24 pb-32 px-6 md:px-12 max-w-container-max mx-auto w-full flex-1' : 'flex-1 flex flex-col justify-center'}>
        {view === 'login' && <LoginView onLogin={handleLogin} />}
        {view === 'home' && (
          <DashboardView 
            user={user} 
            tasks={tasks} 
            onToggleTask={handleToggleTask}
            onSetView={setView}
            persona={persona}
            onTogglePersona={setPersona}
            onUpdateUserFeeling={handleUpdateUserFeeling}
          />
        )}
        {view === 'matrix' && (
          <MatrixView 
            tasks={tasks} 
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onUpdateTaskStatus={handleUpdateTaskStatus}
          />
        )}
        {view === 'calendar' && (
          <CalendarView 
            tasks={tasks} 
            onAddTask={handleAddTask}
          />
        )}
        {view === 'profile' && (
          <ProfileView 
            user={user}
            tasks={tasks}
            onUpdateUserName={handleUpdateUserName}
            onResetTasks={handleResetTasks}
          />
        )}
      </div>

      {/* Mobile Sticky Bottom Navigation bar */}
      {view !== 'login' && (
        <nav className="md:hidden fixed bottom-0 left-0 w-full h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-outline-variant/30 flex justify-around items-center z-50">
          <button 
            onClick={() => setView('home')}
            className={`flex flex-col items-center justify-center gap-1 transition-opacity cursor-pointer ${
              view === 'home' ? 'text-primary' : 'text-on-surface-variant opacity-60'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="font-label-caps text-[9px] uppercase tracking-wider font-bold">Home</span>
          </button>
          
          <button 
            onClick={() => setView('matrix')}
            className={`flex flex-col items-center justify-center gap-1 transition-opacity cursor-pointer ${
              view === 'matrix' ? 'text-primary' : 'text-on-surface-variant opacity-60'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span className="font-label-caps text-[9px] uppercase tracking-wider font-bold">Matrix</span>
          </button>

          <button 
            onClick={() => setView('calendar')}
            className={`flex flex-col items-center justify-center gap-1 transition-opacity cursor-pointer ${
              view === 'calendar' ? 'text-primary' : 'text-on-surface-variant opacity-60'
            }`}
          >
            <CalendarIcon className="w-5 h-5" />
            <span className="font-label-caps text-[9px] uppercase tracking-wider font-bold">Calendar</span>
          </button>

          <button 
            onClick={() => setView('profile')}
            className={`flex flex-col items-center justify-center gap-1 transition-opacity cursor-pointer ${
              view === 'profile' ? 'text-primary' : 'text-on-surface-variant opacity-60'
            }`}
          >
            <UserIcon className="w-5 h-5" />
            <span className="font-label-caps text-[9px] uppercase tracking-wider font-bold">Profile</span>
          </button>
        </nav>
      )}
    </div>
  );
}
