import React, { useState } from "react";
import "./App.css";
import TodoTask from "./components/TodoTask";
import EditTaskForm from "./Components/EditTaskForm";

const App = () => {
  const [task, setTask] = useState("write");
  const [des, setDes] = useState("");
  const [todo, setTodo] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const handleChange = (event) => {
    if (event.target.name === "task") {
      setTask(event.target.value);
    } else {
      setDes(event.target.value);
    }
  };

  const addTask = () => {
    const newTask = {
      id: Date.now(),
      taskName: task,
      taskDes: des,
    };

    setTodo([...todo, newTask]);
    setTask("");
    setDes("");
  };

  const completeTask = (taskNameDelete) => {
    setTodo(
      todo.filter((task) => {
        return task.taskName !== taskNameDelete;
      }),
    );
  };

  const taskEdit = (task) => {
    setEditTask(task);
  };

  const saveTask = (updatedTask) => {
    setTodo(
      todo.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
    setEditTask(null);
  };

  const cancelEdit = () => {
    setEditTask(null);
  };

  return (
    <div className="App">
      <div className="header">Todo List</div>

      <div className="input">
        <input
          type="text"
          placeholder="Task Title"
          name="task"
          value={task}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Task description"
          name="des"
          value={des}
          onChange={handleChange}
        />

        <button onClick={addTask}>+ Add Tasks</button>
      </div>

      <div className="todoList">
        {todo.map((task, key) =>
          editTask && editTask.id === task.id ? (
            <EditTaskForm
              key={key}
              task={task}
              onSave={saveTask}
              onCancel={cancelEdit}
            />
          ) : (
            <TodoTask
              key={key}
              task={task}
              completeTask={completeTask}
              taskEdit={taskEdit}
            />
          ),
        )}
      </div>
    </div>
  );
};

export default App;
