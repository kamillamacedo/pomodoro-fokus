const API_URL = "http://localhost:4242/tasks";

export async function getTasks() {
  try {
      const response = await fetch(API_URL);
      return response.json();
  } catch (error) {
    alert("Ops! Something went wrong!")
    return []
  }
}

export async function createTask(task) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return response.json();
}

export async function updateTask(task) {
  const response = await fetch(`${API_URL}/${task.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return response.json();
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}
