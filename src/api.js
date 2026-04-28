import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const signup = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);

export const getTasks = (token) =>
  API.get("/tasks", { headers: { Authorization: token } });

export const createTask = (title, token) =>
  API.post(
    "/tasks",
    { title },
    { headers: { Authorization: token } }
  );

export const updateTask = (id, token) =>
  API.put(`/tasks/${id}`, {}, { headers: { Authorization: token } });

export const deleteTask = (id, token) =>
  API.delete(`/tasks/${id}`, { headers: { Authorization: token } });
