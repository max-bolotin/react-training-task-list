import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [sortType, setSortType] = useState("date"); // "date" or "priority"
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" or "desc"
  const [openSection, setOpenSection] = useState({
    taskList: false,
    tasks: true,
    completedTasks: true,
  });

  function toggleSection(section) {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function addTask(task) {
    setTasks([...tasks, { ...task, completed: false, id: Date.now() }]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function completeTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  }

  function sortTask(tasks) {
    return tasks.slice().sort((a, b) => {
      if (sortType === "date") {
        return sortOrder === "asc"
          ? new Date(a.deadline) - new Date(b.deadline)
          : new Date(b.deadline) - new Date(a.deadline);
      } else {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return sortOrder === "asc"
          ? priorityOrder[a.priority.toLowerCase()] -
              priorityOrder[b.priority.toLowerCase()]
          : priorityOrder[b.priority.toLowerCase()] -
              priorityOrder[a.priority.toLowerCase()];
      }
    });
  }

  function toggleSortOrder(type) {
    if (sortType === type) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortType(type);
      setSortOrder("asc");
    }
  }

  console.log(tasks);

  const activeTasks = sortTask(tasks.filter((task) => !task.completed));
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="app">
      <div className="task-container">
        <h1>Task List with Priority</h1>
        <button
          className={`close-button ${openSection.taskList ? "open" : ""}`}
          onClick={() => toggleSection("taskList")}
        >
          +
        </button>
        {openSection.taskList && <TaskForm addTask={addTask} />}
      </div>

      <div className="task-container">
        <h2>Tasks</h2>

        <button
          className={`close-button ${openSection.tasks ? "open" : ""}`}
          onClick={() => toggleSection("tasks")}
        >
          +
        </button>
        {openSection.tasks && (
          <>
            <div className="sort-controls">
              <button
                className={`sort-button ${sortType === "date" ? "active" : ""}`}
                onClick={() => toggleSortOrder("date")}
              >
                By Date{" "}
                {sortType === "date" && (sortOrder === "asc" ? "↑" : "↓")}
              </button>
              <button
                className={`sort-button ${
                  sortType === "priority" ? "active" : ""
                }`}
                onClick={() => toggleSortOrder("priority")}
              >
                By Priority{" "}
                {sortType === "priority" && (sortOrder === "asc" ? "↑" : "↓")}
              </button>
            </div>
            <TaskList
              deleteTask={deleteTask}
              completeTask={completeTask}
              activeTasks={activeTasks}
              sortTask={sortTask}
            />
          </>
        )}
      </div>

      <div className="completed-task-container">
        <h2>Complete</h2>
        <div className="sort-controls">
          <button
            className={`close-button ${
              openSection.completedTasks ? "open" : ""
            }`}
            onClick={() => toggleSection("completedTasks")}
          >
            +
          </button>
          {openSection.completedTasks && (
            <CompletedTaskList
              deleteTask={deleteTask}
              completedTasks={completedTasks}
            />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [deadline, setDeadline] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim && deadline) {
      addTask({ title, priority, deadline });
    }
    setTitle("");
    setPriority("Low");
    setDeadline("");
  }

  return (
    <form action="task-form" className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        placeholder="Task title"
        required
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        id="priority-select"
      >
        <option value="" disabled>
          Select priority
        </option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input
        type="datetime-local"
        value={deadline}
        required
        onChange={(e) => setDeadline(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

function TaskList({ deleteTask, completeTask, activeTasks }) {
  console.log(activeTasks);
  return (
    <ul className="task-list">
      {activeTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ))}
      {activeTasks.length === 0 && <p>No tasks</p>}
    </ul>
  );
}

function CompletedTaskList({ deleteTask, completeTask, completedTasks }) {
  return (
    <ul className="completed-task-list">
      {completedTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ))}
      {completedTasks.length === 0 && <p>No completed tasks</p>}
    </ul>
  );
}

function TaskItem({ task, deleteTask, completeTask }) {
  const { title, priority, deadline, id, completed } = task;
  return (
    <li className={`task-item ${priority.toLowerCase()}`} key={id}>
      <div className="task-info">
        <div>
          {title}
          <p>
            <strong>{priority}</strong>
          </p>
        </div>
        <div className="task-deadline">Due: {deadline}</div>
      </div>
      <div className="task-buttons">
        {!completed && (
          <button className="complete-button" onClick={() => completeTask(id)}>
            Complete
          </button>
        )}
        <button className="delete-button" onClick={() => deleteTask(id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Tech stack and React concepts used: React, JSX, props, useState,
        component composition, conditional rendering, event handling, forms,
        lists and keys, array methods (map, filter).
      </p>
      <p>© 2025 Task Manager. All rights reserved.</p>
    </footer>
  );
}

export default App;
