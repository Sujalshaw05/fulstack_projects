import { useEffect, useState, useContext } from "react";
import { request } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const data = await request("/tasks", "GET", null, token);
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    await request("/tasks", "POST", { title }, token);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await request(`/tasks/${id}`, "DELETE", null, token);
    fetchTasks();
  };

  const updateTask = async (id) => {
    const newTitle = prompt("New title:");
    await request(`/tasks/${id}`, "PUT", { title: newTitle }, token);
    fetchTasks();
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      <input onChange={e => setTitle(e.target.value)} placeholder="Task" />
      <button onClick={addTask}>Add</button>

      {tasks.map(t => (
        <div key={t._id}>
          {t.title}
          <button onClick={() => updateTask(t._id)}>Edit</button>
          <button onClick={() => deleteTask(t._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}