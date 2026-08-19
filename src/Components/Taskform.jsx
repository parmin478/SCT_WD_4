import { useEffect, useState } from "react";

function TaskForm({ task, onSubmit, onClose }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDueDate(task.dueDate || "");
      setNotes(task.notes || "");
    } else {
      setTitle("");
      setDueDate("");
      setNotes("");
    }
  }, [task]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onSubmit({
      title: title.trim(),
      dueDate,
      notes: notes.trim(),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="task-form-container">
        <div className="form-header">
          <h2>{task ? "Edit Task" : "Add Task"}</h2>

          <button
            type="button"
            onClick={onClose}
            className="close-btn"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Task Title
          </label>

          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            autoFocus
          />

          <label>
            Due Date & Time
          </label>

          <input
            type="datetime-local"
            value={dueDate}
            onChange={(event) =>
              setDueDate(event.target.value)
            }
          />

          <label>
            Notes
          </label>

          <textarea
            placeholder="Add some notes..."
            value={notes}
            onChange={(event) =>
              setNotes(event.target.value)
            }
            rows="4"
          />

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="cancel-btn"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              {task ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;