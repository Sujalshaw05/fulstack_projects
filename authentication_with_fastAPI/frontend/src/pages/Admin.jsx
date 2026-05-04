import { useEffect, useState, useContext } from "react";
import { request } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function Admin() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    request("/tasks/admin/all", "GET", null, token)
      .then(setTasks);
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      {tasks.map(t => (
        <div key={t._id}>
          {t.title} (User: {t.userId})
        </div>
      ))}
    </div>
  );
}