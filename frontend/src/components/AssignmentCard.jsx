export default function AssignmentCard({ item, onToggle, onEdit, onDelete }) {
  const date = new Date(item.dueDate);
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
  const overdue = !item.completed && item.dueDate.slice(0, 10) < today;
  const state = item.completed ? 'done' : overdue ? 'overdue' : '';
  const part = (options) => date.toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });

  return (
    <article className={`panel card ${state}`}>
      <time dateTime={item.dueDate.slice(0, 10)}>
        <strong>{part({ day: 'numeric' })}</strong>
        {part({ month: 'short', year: 'numeric' })}
      </time>
      <div>
        <h3>{item.title}</h3>
        <p>{item.subject}{overdue && <b> (overdue)</b>}{item.completed && <b> (completed)</b>}</p>
        {item.description && <p>{item.description}</p>}
        <div className="actions">
          <button onClick={onToggle}>{item.completed ? 'Mark pending' : 'Mark completed'}</button>
          <button className="secondary" onClick={onEdit}>Edit</button>
          <button className="secondary" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </article>
  );
}
