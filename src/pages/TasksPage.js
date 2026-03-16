import { useMemo, useState } from 'react';
import AppModal from '../components/AppModal';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { STATUS_OPTIONS } from '../data/seed';
import useTaskStore from '../store/useTaskStore';

function TasksPage() {
  const { tasks, users, addTask, updateTask, removeTask, isWorking } =
    useTaskStore();
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const visibleTasks = useMemo(() => {
    if (statusFilter === 'all') {
      return tasks;
    }

    return tasks.filter((task) => task.status === statusFilter);
  }, [statusFilter, tasks]);

  const openCreateModal = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const closeModal = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(false);
  };

  const handleSubmit = async (values) => {
    if (selectedTask) {
      await updateTask(selectedTask.id, values);
    } else {
      await addTask(values);
    }

    closeModal();
  };

  const handleDelete = async (taskId) => {
    await removeTask(taskId);
  };

  return (
    <section>
      <PageHeader
        eyebrow="Tasks"
        title="Task board"
        description="Task code."
        action={
          <button
            className="primary-button"
            type="button"
            onClick={openCreateModal}
            disabled={isWorking}
          >
            Add task
          </button>
        }
      />

      <div className="toolbar">
        <label className="filter-field">
          <span>Filter by status</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visibleTasks.length ? (
        <div className="cards-grid">
          {visibleTasks.map((task) => {
            const assignee = users.find((user) => user.id === task.assigneeId);

            return (
              <TaskCard
                key={task.id}
                task={task}
                assigneeName={assignee?.name}
                onEdit={() => openEditModal(task)}
                onDelete={() => handleDelete(task.id)}
                disabled={isWorking}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="Tasklar topilmadi"
          description="Filterga mos task yo'q. Yangi task qo'shing yoki filterni o'zgartiring."
          actionLabel="Add first task"
          onAction={openCreateModal}
        />
      )}

      <AppModal
        isOpen={isTaskModalOpen}
        onClose={closeModal}
        title={selectedTask ? 'Edit task' : 'Add new task'}
        subtitle="Bitta modal ichida task yaratish va tahrirlash."
      >
        <TaskForm
          task={selectedTask}
          users={users}
          tasks={tasks}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isBusy={isWorking}
        />
      </AppModal>
    </section>
  );
}

export default TasksPage;
