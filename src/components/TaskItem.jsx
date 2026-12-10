function TaskItem({ task, toggleTask, editTask, deleteTask }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <div className="task-info">
        <span className="task-title">{task.title}</span>
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>
      </div>

      <div className="task-actions">
        <button
          className="edit-btn"
          onClick={() => editTask(task)}
          disabled={task.completed}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
