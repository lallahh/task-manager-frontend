import { useState, useEffect } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH TASKS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("ERROR:", err);
        setLoading(false);
      });
  }, []);

  // 🗑 DELETE TASK
  const deleteTask = (id) => {
    fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setTasks((prev) => prev.filter((t) => t._id !== id));
      })
      .catch((err) => console.log(err));
  };

  // 🔄 MOVE TASK
  const moveTask = (task, direction) => {
    let newStatus = task.status;

    if (direction === "forward") {
      if (task.status === "Backlog") newStatus = "Pending";
      else if (task.status === "Pending") newStatus = "Complete";
    } else {
      if (task.status === "Complete") newStatus = "Pending";
      else if (task.status === "Pending") newStatus = "Backlog";
    }

    fetch(`http://localhost:5000/api/tasks/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTasks((prev) =>
          prev.map((t) =>
            t._id === updatedTask._id ? updatedTask : t
          )
        );
      })
      .catch((err) => console.log(err));
  };

  // 📊 PROGRESS
  const completeTasks = tasks.filter(
    (t) => t.status === "Complete"
  );

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completeTasks.length / tasks.length) * 100
        );

  // ⏳ LOADING
  if (loading) return <p>Loading tasks...</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1 style={{ color: "#d63384" }}>🌸 Task Manager</h1>

      {/* 📊 PROGRESS */}
      <div
        style={{
          background: "#ffe4ec",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "20px",
        }}
      >
        <h3>Progress: {progress}%</h3>

        <div
          style={{
            width: "100%",
            height: "10px",
            background: "#ffc0cb",
            borderRadius: "10px",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "#ff69b4",
              borderRadius: "10px",
            }}
          />
        </div>
      </div>

      {/* 📋 TASK LIST */}
      {[...tasks]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((task, index) => (
          <div
            key={task._id}
            style={{
              background: "#fff0f7",
              border: "1px solid #ffc0cb",
              padding: "15px",
              borderRadius: "15px",
              marginBottom: "10px",
              boxShadow: "0 2px 8px rgba(255,105,180,0.2)",
            }}
          >
            <strong style={{ color: "#d63384" }}>
              {index + 1}. {task.name}
            </strong>

            <p>Status: {task.status}</p>

            <div style={{ marginTop: "10px" }}>
              <button onClick={() => moveTask(task, "back")}>
                ←
              </button>

              <button
                onClick={() => moveTask(task, "forward")}
                style={{ marginLeft: "5px" }}
              >
                →
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                style={{
                  marginLeft: "10px",
                  background: "#ff4d6d",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

export default Tasks;