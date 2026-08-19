import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import "./App.css";

function App() {
  const [lists, setLists] = useState(() => {
    const savedLists = localStorage.getItem("todo-lists");

    if (savedLists) {
      return JSON.parse(savedLists);
    }

    return [
      {
        id: crypto.randomUUID(),
        name: "Personal",
        tasks: [],
      },
    ];
  });

  const [activeListId, setActiveListId] = useState(() => {
    const savedActiveList = localStorage.getItem("active-list");

    return savedActiveList || null;
  });

  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Select first list when app starts
  useEffect(() => {
    if (!activeListId && lists.length > 0) {
      setActiveListId(lists[0].id);
    }
  }, [lists, activeListId]);

  // Save lists whenever they change
  useEffect(() => {
    localStorage.setItem("todo-lists", JSON.stringify(lists));
  }, [lists]);

  // Save active list
  useEffect(() => {
    if (activeListId) {
      localStorage.setItem("active-list", activeListId);
    }
  }, [activeListId]);

  const activeList = lists.find(
    (list) => list.id === activeListId
  );

  // Create a new list
  const addList = () => {
    const name = prompt("Enter list name:");

    if (!name || !name.trim()) {
      return;
    }

    const newList = {
      id: crypto.randomUUID(),
      name: name.trim(),
      tasks: [],
    };

    setLists((prevLists) => [...prevLists, newList]);
    setActiveListId(newList.id);
    setFilter("all");
  };

  // Delete entire list
  const deleteList = (listId) => {
    const list = lists.find((item) => item.id === listId);

    if (!list) {
      return;
    }

    const confirmDelete = window.confirm(
      `Delete "${list.name}" and all its tasks?`
    );

    if (!confirmDelete) {
      return;
    }

    const remainingLists = lists.filter(
      (item) => item.id !== listId
    );

    setLists(remainingLists);

    if (remainingLists.length > 0) {
      setActiveListId(remainingLists[0].id);
    } else {
      setActiveListId(null);
    }

    setShowForm(false);
    setEditingTask(null);
  };

  // Add new task
  const addTask = (taskData) => {
    if (!activeListId) {
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      title: taskData.title,
      dueDate: taskData.dueDate,
      notes: taskData.notes,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: [...list.tasks, newTask],
            }
          : list
      )
    );

    setShowForm(false);
  };

  // Update existing task
  const updateTask = (taskData) => {
    if (!activeListId || !editingTask) {
      return;
    }

    setLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: list.tasks.map((task) =>
                task.id === editingTask.id
                  ? {
                      ...task,
                      title: taskData.title,
                      dueDate: taskData.dueDate,
                      notes: taskData.notes,
                    }
                  : task
              ),
            }
          : list
      )
    );

    setEditingTask(null);
    setShowForm(false);
  };

  // Complete / incomplete
  const toggleTask = (taskId) => {
    setLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: list.tasks.map((task) =>
                task.id === taskId
                  ? {
                      ...task,
                      completed: !task.completed,
                    }
                  : task
              ),
            }
          : list
      )
    );
  };

  // Delete task
  const deleteTask = (taskId) => {
    setLists((prevLists) =>
      prevLists.map((list) =>
        list.id === activeListId
          ? {
              ...list,
              tasks: list.tasks.filter(
                (task) => task.id !== taskId
              ),
            }
          : list
      )
    );
  };

  const startEditing = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const startAdding = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="app">
      <Sidebar
        lists={lists}
        activeListId={activeListId}
        onSelectList={(id) => {
          setActiveListId(id);
          setFilter("all");
        }}
        onAddList={addList}
        onDeleteList={deleteList}
      />

      <main className="main-content">
        {activeList ? (
          <>
            <header className="top-bar">
              <div>
                <h1>{activeList.name}</h1>

                <p>
                  {activeList.tasks.length}{" "}
                  {activeList.tasks.length === 1
                    ? "task"
                    : "tasks"}
                </p>
              </div>

              <button
                className="add-task-btn"
                onClick={startAdding}
              >
                + Add Task
              </button>
            </header>

            <div className="filters">
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={filter === "open" ? "active" : ""}
                onClick={() => setFilter("open")}
              >
                Open
              </button>

              <button
                className={
                  filter === "completed" ? "active" : ""
                }
                onClick={() => setFilter("completed")}
              >
                Completed
              </button>
            </div>

            <TaskList
              tasks={activeList.tasks}
              filter={filter}
              onToggle={toggleTask}
              onEdit={startEditing}
              onDelete={deleteTask}
            />

            {showForm && (
              <TaskForm
                task={editingTask}
                onSubmit={
                  editingTask ? updateTask : addTask
                }
                onClose={closeForm}
              />
            )}
          </>
        ) : (
          <div className="empty-app">
            <h2>No lists yet</h2>

            <button
              className="add-task-btn"
              onClick={addList}
            >
              + Create List
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;