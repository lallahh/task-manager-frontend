import { Link } from "react-router-dom";

function ItemCard({ task, deleteTask, toggleComplete }) {
  return (
    <div className="card">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        Status: {task.completed ? "Completed" : "Pending"}
      </p>

      <button onClick={() => toggleComplete(task.id)}>
        Mark Complete
      </button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>

      <br /><br />

      <Link to={`/details/${task.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default ItemCard;