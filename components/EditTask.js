import React, { useState } from "react";
import "../App.css";

const EditTaskForm = ({ task, onSave, onCancel }) => {
  const [taskName, setTaskName] = useState(task.taskName);
  const [taskDes, setTaskDes] = useState(task.taskDes);

  const handleChange = (event) => {
    if (event.target.name === "taskName") {
      setTaskName(event.target.value);
    } else {
      setTaskDes(event.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...task, taskName, taskDes });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="edit-task">
        <div className="edit-content">
          <span>
            <input
              type="text"
              placeholder="Edit Task Title"
              name="taskName"
              value={taskName}
              onChange={handleChange}
            />
          </span>

          <span>
            <input
              type="text"
              placeholder="Edit Task Des"
              name="taskDes"
              value={taskDes}
              onChange={handleChange}
            />
          </span>

          <button type="submit">Save</button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditTaskForm;
