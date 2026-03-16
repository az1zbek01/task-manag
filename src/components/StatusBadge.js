import { STATUS_OPTIONS } from '../data/seed';

function StatusBadge({ status }) {
  const item = STATUS_OPTIONS.find((option) => option.value === status);

  return (
    <span className={`status-badge ${status}`}>
      {item ? item.label : 'Unknown'}
    </span>
  );
}

export default StatusBadge;
