import React from "react";
import TaskItem from "./taskitem.jsx";

function TaskList({ tasks, deleteTask, toggleTask }) {

  if (tasks.length === 0) {
    return <p className="empty">No tasks available</p>
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  )
}

export default TaskList