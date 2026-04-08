import React, { useState } from "react";

function TaskInput(props) {

  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task !== "") {
      props.addTask(task);
      setTask("");
    }
  };

  return (
    <div className="task-input">

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={handleAdd}>Add Task</button>

    </div>
  );
}

export default TaskInput;