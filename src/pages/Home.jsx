function Home() {
  return (
    <div className="notepad">
      <div className="flower-clip">🌸</div>

      <h1 className="main-title">TaskBuddy</h1>

      <h2 className="welcome-title">
        Welcome to TaskBuddy 🎉
      </h2>

      <p className="tagline">
        Turning to-do’s into small victories
      </p>

      <h3 className="subtitle">
        Your Productivity Partner
      </h3>

      <p className="description">
        Manage personal tasks, collaborative work,
        and track progress beautifully using:
      </p>

      <ul className="task-list">
        <li>📋 Backlog</li>
        <li>⏰ Pending</li>
        <li>✔ Complete</li>
      </ul>
    </div>
  );
}

export default Home;