const BASE_URL = "http://192.168.0.10:3000";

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
  // Primero obtenemos la tarea completa para no perder title ni description
  const taskRes = await fetch(`${BASE_URL}/todos/${id}`);
  const taskData = await taskRes.json();
  const task = taskData.data;

  // Luego mandamos el PUT con todos los campos, solo invirtiendo completed
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: task.title,
      description: task.description,
      completed: !currentCompleted,
    }),
  });
  return res.json();
};