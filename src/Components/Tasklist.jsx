import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  filter,
  onToggle,
  onEdit,
  onDelete,
}) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === "open") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-tasks">
        <div className="empty-icon">✓</div>

        <h3>
          {filter === "completed"
            ? "No completed tasks"
            : filter === "open"
            ? "No open tasks"
            : "No tasks yet"}
        </h3>

        <p>
          {filter === "all" &&
            "Add your first task to get started."}
        </p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;