import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddItem({ addTask }) {
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    type: "Individual",
    status: "Backlog",
    assignedTo: ""
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(task);
    navigate("/list");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add New Task ✨</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Task Description"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <select
            name="type"
            className="form-select mb-3"
            onChange={handleChange}
          >
            <option>Individual</option>
            <option>Collaborative</option>
          </select>

          <select
            name="status"
            className="form-select mb-3"
            onChange={handleChange}
          >
            <option>Backlog</option>
            <option>Pending</option>
            <option>Complete</option>
          </select>

          <input
            type="text"
            name="assignedTo"
            placeholder="Assigned To"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary">
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddItem;