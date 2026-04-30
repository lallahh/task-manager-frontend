import { useParams } from "react-router-dom";

function Details({ tasks }) {
  const { id } = useParams();

  const task = tasks.find(
    task => task.id === Number(id)
  );

  if (!task) {
    return <h2>Task not found</h2>;
  }

  return (
    <div className="page">
      <h1>{task.title}</h1>

      <p>{task.description}</p>

      <p>
        Status: {task.completed ? "Completed" : "Pending"}
      </p>
    </div>
  );
}

export default Details;