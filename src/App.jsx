import { useState } from "react"
import TaskInput from "./taskinput"
import TaskList from "./tasklist"
import "./App.css"

function App() {

  const [tasks, setTasks] = useState([])
  const [showTasks, setShowTasks] = useState(false)

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    }

    setTasks([...tasks, newTask])
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          Task Manager
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#tasks">Tasks</a>
          </div>
          </nav>
          
        

      {/* HOMEPAGE */}
      <section className="home">
        <h1>Welcome to My Task Manager</h1>
        <p>Organize your tasks efficiently</p>
      </section>


      {/* TASK CARD */}
      <div id="tasks" className="task-card" onClick={() => setShowTasks(true)}>
        <h3>Open Task Manager</h3>
        <p>Click here to manage your tasks</p>
      </div>


      {/* TASK MANAGER */}
      {showTasks && (
        <section id="task-section">
          <div className="container">
          <TaskInput addTask={addTask} />
          <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
        </div>
        </section>
       
     )}

     <footer className="footer">

  <div className="footer-container">

    <div className="footer-column">
      <h3>Task Manager</h3>
      <p>Organize your daily work and stay productive.</p>
    </div>

    <div className="footer-column">
      <h3>Links</h3>
      <p>Home</p>
      <p>Tasks</p>
      <p>About</p>
    </div>

    <div className="footer-column">
      <h3>Contact</h3>
      <p>Email: support@task.com</p>
      <p>Phone: 9876543210</p>
    </div>

    <div className="footer-column">
      <h3>Follow Us</h3>
      <p>Instagram</p>
      <p>Twitter</p>
      <p>LinkedIn</p>
    </div>

  </div>

</footer>
      

    </div>
  )
}

export default App