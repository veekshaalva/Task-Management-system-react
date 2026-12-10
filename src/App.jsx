import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  var unused = 5;
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editingTask, setEditingTask] = useState(null);

  function addTask(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function updateTask(updatedTask) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
    setEditingTask(null);
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );

    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function editTask(task) {
    setEditingTask(task);
  }

  function cancelEdit() {
    setEditingTask(null);
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") {
      return !task.completed;
    }

    if (filter === "Completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="app-header">
          <h1>My To-Do List</h1>
          <p className="subtitle">Organize your tasks by priority</p>
        </header>

        <div className="stats">
          <div className="stat-card">
            <h2>{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{pendingTasks}</h2>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h2>{completedTasks}</h2>
            <p>Completed</p>
          </div>
        </div>

        <TaskForm
          addTask={addTask}
          editingTask={editingTask}
          updateTask={updateTask}
          cancelEdit={cancelEdit}
        />

        <div className="filter-buttons">
          {["All", "Pending", "Completed"].map((item) => (
            <button
              type="button"
              key={item}
              className={filter === item ? "active-filter" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <section className="task-section">
          <div className="task-section-header">
            <h2>My Tasks</h2>
            <span>
              {filteredTasks.length}{" "}
              {filteredTasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>

          <TaskList
            tasks={filteredTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTask={editTask}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
