const BASE_URL = "http://192.168.1.209:3000";

export const getTasks = async () => {
  const res = await fetch(`${BASE_URL}/todos`);
  return res.json();
};

export const getTask = async (id) => {
  const res = await fetch(`${BASE_URL}/todos/${id}`);
  return res.json();
};

export const createTask = async (task) => {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
};

export const updateTask = async (id, task) => {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
};

export const deleteTask = async (id) => {
  await fetch(`${BASE_URL}/todos/${id}`, { method: "DELETE" });
};

export const toggleTask = async (id, currentCompleted) => {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !currentCompleted }),
  });
  return res.json();
};