import { Task, User } from '../types';

export const INITIAL_USER: User = {
  name: 'Stitch',
  email: 'stitch@stunny.io',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMgjQvojYEmVQeQF6DYsIbFYHuBOpkCgcSesnzetGnCJMddVEdIqGGeS4gjTRw1p0ZCnesY4YjQfvTtF_BAMZ_y-UG74vZ6514mcpGAATf3BEcvJqpJhllNP2f3MGFozEGkDOtQIcQfW2z5yrLARdd17Bsfk01UD1pgkqJJqB1Pwx1U5nHrSImPsHzR7EdavIyleOJuEYqViEcNnMHmx43-Rzf9EQCrEl1Oi3STANqkk4sAGOL9if2DB1pBVpvtoa95xs3mnp2HdUZ',
  streak: 7,
  feeling: 'good'
};

export const INITIAL_TASKS: Task[] = [
  // Quadrant 1: Urgent & Important (DO NOW)
  {
    id: 't1',
    title: 'Q4 Revenue Audit Report',
    description: 'Submission required by 5:00 PM today for board review.',
    category: 'work',
    quadrant: 'Q1',
    status: 'doing',
    dueDate: 'Today at 5:00 PM'
  },
  {
    id: 't2',
    title: 'Client Presentation Deck',
    description: 'Review pitch notes and align design guidelines.',
    category: 'work',
    quadrant: 'Q1',
    status: 'todo'
  },
  
  // Quadrant 2: Not Urgent & Important (SCHEDULE)
  {
    id: 't3',
    title: 'Learn Advanced Figma Prototyping',
    description: 'Deep work session scheduled for Friday.',
    category: 'work',
    quadrant: 'Q2',
    status: 'todo'
  },
  {
    id: 't4',
    title: 'Monthly Gym Subscription Renewal',
    description: 'Ensure payment details are updated.',
    category: 'personal',
    quadrant: 'Q2',
    status: 'done'
  },

  // Quadrant 3: Urgent & Not Important (DELEGATE)
  {
    id: 't5',
    title: 'Book Flight for Marketing Summit',
    description: 'Delegate to Office Admin.',
    category: 'work',
    quadrant: 'Q3',
    status: 'todo'
  },

  // Quadrant 4: Not Urgent & Not Important (ELIMINATE)
  {
    id: 't6',
    title: 'Clean out Downloads Folder',
    description: 'Archive important archives and wipe temporary cache files.',
    category: 'personal',
    quadrant: 'Q4',
    status: 'todo'
  },

  // Additional checklist tasks visible on Home view
  {
    id: 't7',
    title: 'Review Client Pitch Decks',
    description: 'Due in 2 hours • Project Alpha',
    category: 'work',
    quadrant: 'Q1',
    status: 'todo'
  },
  {
    id: 't8',
    title: 'Update Team Dashboard',
    description: 'Due Today • Operations',
    category: 'work',
    quadrant: 'Q1',
    status: 'todo'
  },
  {
    id: 't9',
    title: 'Weekly Sync Notes',
    description: 'Past Due • Internal',
    category: 'work',
    quadrant: 'Q1',
    status: 'todo'
  }
];
