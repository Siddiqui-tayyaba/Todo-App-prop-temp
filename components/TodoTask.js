import React from "react";
import "../App.css";

const TodoTask = ({ task, completeTask, taskEdit }) => {
  return (
    <div className="input">
      <div className="tasktodo">
        <div className="content">
          <span>{task.taskName}</span>
          <span>{task.taskDes}</span>
        </div>

        <button onClick={() => taskEdit(task)}>Edit</button>
        <button onClick={() => completeTask(task.taskName)}>Delete</button>
      </div>
    </div>
  );
};

export default TodoTask;
