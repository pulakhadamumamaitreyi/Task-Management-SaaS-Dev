import { useState, useEffect } from "react";
import {
  login,
  signup,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await getTasks(token);
    setTasks(res.data);
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const handleLogin = async () => {
    const res = await login({ email: "test@test.com", password: "1234" });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  const handleSignup = async () => {
    await signup({ email: "test@test.com", password: "1234" });
    alert("User created");
  };

  const addTask = async () => {
    await createTask(title, token);
    setTitle("");
    fetchTasks();
  };

  return (
    <div className="p-5">
      {!token ? (
        <>
          <button onClick={handleSignup}>Signup</button>
          <button onClick={handleLogin}>Login</button>
        </>
      ) : (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task"
          />
          <button onClick={addTask}>Add</button>

          {tasks.map((t) => (
            <div key={t.id}>
              {t.title} - {t.status}
              <button onClick={() => updateTask(t.id, token)}>✔</button>
              <button onClick={() => deleteTask(t.id, token)}>❌</button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default App;
