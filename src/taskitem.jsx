function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="task">

      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="task-actions">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>

      </div>

    </div>
  )
}

export default TaskItem