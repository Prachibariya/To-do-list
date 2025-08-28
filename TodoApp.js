// src/TodoApp.js
import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={styles.container}>
      <h2>📝 My To-Do List</h2>
      <div style={styles.row}>
        <input
          style={styles.input}
          type="text"
          value={task}
          placeholder="Enter a task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button style={styles.btn} onClick={addTask}>
          Add
        </button>
      </div>
      <ul style={styles.list}>
        {tasks.map((t, i) => (
          <li key={i} style={styles.item}>
            {t}
            <button style={styles.delete} onClick={() => deleteTask(i)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { padding: 20, fontFamily: "Arial" },
  row: { display: "flex", gap: 10, marginBottom: 15 },
  input: { flex: 1, padding: 8 },
  btn: { padding: "8px 12px", background: "green", color: "white", border: "none" },
  list: { listStyle: "none", padding: 0 },
  item: { display: "flex", justifyContent: "space-between", margin: "5px 0" },
  delete: { background: "red", color: "white", border: "none" }
};

export default TodoApp;
