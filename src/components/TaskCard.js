import StatusBadge from './StatusBadge';

function TaskCard({ task, assigneeName, onEdit, onDelete, disabled }) {
  return (
    <article className="content-card task-card">
      <div className="task-card-top">
        <span className="task-code">{task.code}</span>
        <StatusBadge status={task.status} />
      </div>

      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="task-meta">
        <span>
          <strong>Assigned to:</strong> {assigneeName || 'Unassigned'}
        </span>
      </div>

      <div className="card-actions">
        <button
          className="secondary-button"
          type="button"
          onClick={onEdit}
          disabled={disabled}
        >
          Edit
        </button>
        <button
          className="danger-button"
          type="button"
          onClick={onDelete}
          disabled={disabled}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
