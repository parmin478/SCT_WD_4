function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const isOverdue =
    task.dueDate &&
    !task.completed &&
    new Date(task.dueDate) < new Date();

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null;

  return (
    <div
      className={`task-item ${
        task.completed ? "completed" : ""
      } ${isOverdue ? "overdue" : ""}`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <div className="task-content">
        <h3>{task.title}</h3>

        {task.notes && (
          <p className="task-notes">
            {task.notes}
          </p>
        )}

        {formattedDate && (
          <div className="task-date">
            <span>📅</span>

            <span>
              {isOverdue ? "Overdue: " : ""}
              {formattedDate}
            </span>
          </div>
        )}
      </div>

      <div className="task-actions">
        <button
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          ✏️
        </button>

        <button
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TaskItem;