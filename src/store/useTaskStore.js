import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTasks, initialUsers } from '../data/seed';

const createId = (prefix) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
const wait = (duration = 900) =>
  new Promise((resolve) => setTimeout(resolve, duration));

const normalizeTask = (values) => ({
  code: values.code.trim().toUpperCase(),
  title: values.title.trim(),
  description: values.description.trim(),
  status: values.status,
  assigneeId: values.assigneeId || '',
});

const normalizeUser = (values) => ({
  name: values.name.trim(),
  email: values.email.trim().toLowerCase(),
  role: values.role.trim(),
});

const useTaskStore = create(
  persist(
    (set) => ({
      isHydrated: false,
      isWorking: false,
      loadingText: 'Loading...',
      users: initialUsers,
      tasks: initialTasks,
      setHydrated: () => set({ isHydrated: true }),
      addTask: async (values) => {
        set({ isWorking: true, loadingText: 'Saving task...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          tasks: [
            {
              id: createId('task'),
              createdAt: new Date().toISOString(),
              ...normalizeTask(values),
            },
            ...state.tasks,
          ],
        }));
      },
      updateTask: async (taskId, values) => {
        set({ isWorking: true, loadingText: 'Updating task...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, ...normalizeTask(values) } : task
          ),
        }));
      },
      removeTask: async (taskId) => {
        set({ isWorking: true, loadingText: 'Deleting task...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          tasks: state.tasks.filter((task) => task.id !== taskId),
        }));
      },
      addUser: async (values) => {
        set({ isWorking: true, loadingText: 'Saving user...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          users: [
            ...state.users,
            {
              id: createId('user'),
              ...normalizeUser(values),
            },
          ],
        }));
      },
      updateUser: async (userId, values) => {
        set({ isWorking: true, loadingText: 'Updating user...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          users: state.users.map((user) =>
            user.id === userId ? { ...user, ...normalizeUser(values) } : user
          ),
        }));
      },
      removeUser: async (userId) => {
        set({ isWorking: true, loadingText: 'Deleting user...' });
        await wait();
        set((state) => ({
          isWorking: false,
          loadingText: 'Loading...',
          users: state.users.filter((user) => user.id !== userId),
          tasks: state.tasks.map((task) =>
            task.assigneeId === userId ? { ...task, assigneeId: '' } : task
          ),
        }));
      },
    }),
    {
      name: 'task-manager-store',
      partialize: (state) => ({
        users: state.users,
        tasks: state.tasks,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);

export default useTaskStore;
