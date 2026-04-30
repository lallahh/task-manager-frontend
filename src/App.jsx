import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <div className="app-container">

        {/* NAVBAR */}
        <nav className="navbar">
          <div className="logo">
            TaskBuddy 🎀
          </div>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/tasks">Tasks</Link>
            <Link to="/add-task">Add Task</Link>
          </div>

          <div className="auth-links">
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </div>
        </nav>

        {/* PAGES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;