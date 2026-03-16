import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import useTaskStore from '../store/useTaskStore';

function OverviewPage() {
  const { tasks, users } = useTaskStore();



  return (
    <section>
      <PageHeader
        eyebrow="Dashboard"
        title="Project overview"
        description="task biriktirilgan ."
      />

      <div className="overview-grid">
        <div className="content-card">
          <div className="section-head">
            <h3>Recent tasks</h3>
            <Link className="text-link" to="/tasks">
              Open tasks
            </Link>
          </div>

          {tasks.length ? (
            <div className="stack-list">
              {tasks.slice(0, 4).map((task) => {
                const assignee = users.find((user) => user.id === task.assigneeId);

                return (
                  <div key={task.id} className="mini-row">
                    <div>
                      <strong>{task.code}</strong>
                      <p>{task.title}</p>
                      <small>{assignee ? assignee.name : 'Unassigned'}</small>
                    </div>
                    <StatusBadge status={task.status} />
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="Tasklar topilmadi"
              description="Avval task qo'shib ko'ring."
            />
          )}
        </div>

        <div className="content-card">
          <div className="section-head">
            <h3>Team</h3>
            <Link className="text-link" to="/users">
              Manage users
            </Link>
          </div>

          {users.length ? (
            <div className="stack-list">
              {users.map((user) => {
                const userTaskCount = tasks.filter(
                  (task) => task.assigneeId === user.id
                ).length;

                return (
                  <div key={user.id} className="mini-row">
                    <div>
                      <strong>{user.name}</strong>
                      <p>{user.role}</p>
                    </div>
                    <small>{userTaskCount} task</small>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title="Userlar topilmadi"
              description="Tasklarni biriktirish uchun user qo'shing."
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default OverviewPage;
