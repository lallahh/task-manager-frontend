function List() {
  const tasks = [
    {
      id: 1,
      title: "Complete Assignment",
      status: "Pending"
    },
    {
      id: 2,
      title: "Study React Backend",
      status: "Backlog"
    },
    {
      id: 3,
      title: "Submit Project",
      status: "Complete"
    }
  ];

  return (
    <div className="container">
      <div className="dashboard-card">
        <h1>My Tasks 📋</h1>

        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              background: "#fff",
              padding: "15px",
              marginTop: "15px",
              borderRadius: "12px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
            }}
          >
            <h3>{task.title}</h3>
            <p>Status: {task.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default List;