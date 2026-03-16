function UserCard({ user, assignedCount, onDelete, disabled }) {
  return (
    <article className="content-card user-card">
      <div>
        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>

      <div className="user-meta">
        <span>{user.email}</span>
        <span>{assignedCount} ta task biriktirilgan</span>
      </div>

      <div className="card-actions">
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

export default UserCard;
