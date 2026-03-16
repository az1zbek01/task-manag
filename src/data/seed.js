export const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export const initialUsers = [
  {
    id: 'user-1',
    name: 'Ali Valiyev',
    email: 'ali@example.com',
    role: 'Frontend Developer',
  },
  {
    id: 'user-2',
    name: 'Madina Karimova',
    email: 'madina@example.com',
    role: 'Project Manager',
  },
];

export const initialTasks = [
  {
    id: 'task-1',
    code: 'TSK-101',
    title: 'Landing page design review',
    description: 'Homepage bo\'limlarini tekshirish va ranglarni yakunlash.',
    status: 'in-progress',
    assigneeId: 'user-2',
    createdAt: '2026-03-10T09:00:00.000Z',
  },
  {
    id: 'task-2',
    code: 'TSK-102',
    title: 'Sidebar navigation create',
    description: 'Page lar uchun sodda sidebar layout tayyorlash.',
    status: 'todo',
    assigneeId: 'user-1',
    createdAt: '2026-03-11T11:30:00.000Z',
  },
  {
    id: 'task-3',
    code: 'TSK-103',
    title: 'Task assign logic',
    description: 'Task kimga tegishli ekanini store ichida saqlash.',
    status: 'done',
    assigneeId: '',
    createdAt: '2026-03-09T16:15:00.000Z',
  },
];
