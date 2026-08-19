function Sidebar({
  lists,
  activeListId,
  onSelectList,
  onAddList,
  onDeleteList,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>My Tasks</h2>

        <button
          className="add-list-btn"
          onClick={onAddList}
          title="Add list"
        >
          +
        </button>
      </div>

      <div className="list-container">
        {lists.map((list) => (
          <div
            key={list.id}
            className={`sidebar-list ${
              list.id === activeListId ? "selected" : ""
            }`}
          >
            <button
              className="list-name"
              onClick={() => onSelectList(list.id)}
            >
              <span>{list.name}</span>

              <span className="task-count">
                {list.tasks.length}
              </span>
            </button>

            <button
              className="delete-list-btn"
              onClick={() => onDeleteList(list.id)}
              title="Delete list"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;