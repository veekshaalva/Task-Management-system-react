import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask, editTask, deleteTask }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks found. Add a task!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          editTask={editTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
