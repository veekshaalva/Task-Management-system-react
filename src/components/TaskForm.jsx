import { useEffect, useState } from "react";

function TaskForm({ addTask, editingTask, updateTask, cancelEdit }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setPriority(editingTask.priority);
    } else {
      setTitle("");
      setPriority("Medium");
    }
  }, [editingTask]);

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    if (editingTask) {
      updateTask({
        ...editingTask,
        title: title.trim(),
        priority: priority
      });
    } else {
      addTask({
        id: Date.now(),
        title: title.trim(),
        priority: priority,
        completed: false
      });
    }

    setTitle("");
    setPriority("Medium");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>

      <button type="submit" className="add-btn">
        {editingTask ? "Update Task" : "Add Task"}
      </button>

      {editingTask && (
        <button
          type="button"
          className="cancel-btn"
          onClick={cancelEdit}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;
