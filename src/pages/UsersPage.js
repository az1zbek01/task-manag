import { useState } from 'react';
import AppModal from '../components/AppModal';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import UserCard from '../components/UserCard';
import UserForm from '../components/UserForm';
import useTaskStore from '../store/useTaskStore';

function UsersPage() {
  const { users, tasks, addUser, removeUser, isWorking } = useTaskStore();
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  const openModal = () => setIsUserModalOpen(true);
  const closeModal = () => setIsUserModalOpen(false);

  const handleSubmit = async (values) => {
    await addUser(values);
    closeModal();
  };

  return (
    <section>
      <PageHeader
        eyebrow="Users"
        title="Team members"
        description="User qo'shish, o'chirish"
        action={
          <button
            className="primary-button"
            type="button"
            onClick={openModal}
            disabled={isWorking}
          >
            Add user
          </button>
        }
      />

      {users.length ? (
        <div className="cards-grid">
          {users.map((user) => {
            const assignedCount = tasks.filter(
              (task) => task.assigneeId === user.id
            ).length;

            return (
              <UserCard
                key={user.id}
                user={user}
                assignedCount={assignedCount}
                onDelete={async () => {
                  await removeUser(user.id);
                }}
                disabled={isWorking}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="Userlar hali yo'q"
          description="Avval user qo'shing, keyin tasklarni ularga biriktiring."
          actionLabel="Add first user"
          onAction={openModal}
        />
      )}

      <AppModal
        isOpen={isUserModalOpen}
        onClose={closeModal}
        title="Add new user"
        subtitle="User yaratish uchun ham shu reusable modal ishlatiladi."
      >
        <UserForm
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isBusy={isWorking}
        />
      </AppModal>
    </section>
  );
}

export default UsersPage;
