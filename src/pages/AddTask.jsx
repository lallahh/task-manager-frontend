import { useState } from "react";

function AddTask() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Backlog"
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let existingTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    existingTasks.push(task);

    localStorage.setItem(
      "tasks",
      JSON.stringify(existingTasks)
    );

    alert("Task Added Successfully!");

    setTask({
      title: "",
      description: "",
      status: "Backlog"
    });
  };

  return (
    <div>
      <h1 className="main-title">Add Task ➕</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
        >
          <option>Backlog</option>
          <option>Pending</option>
          <option>Complete</option>
        </select>

        <br /><br />

        <button type="submit">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTask;