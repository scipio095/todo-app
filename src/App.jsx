import { useReducer, useState } from "react";
import "./App.css";
import { TaskList } from "./components/TaskList";
import { taskReducer } from "./utils/taskReducer";
import { TaskContext } from "./utils/taskContext";

function App() {
  const [newTask, setNewTask] = useState("");
  const [tasks, dispatch] = useReducer(
    taskReducer,
    localStorage.getItem("tasks")
      ? JSON.parse(localStorage.getItem("tasks"))
      : [],
  );

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      <h1>Todo App</h1>
      <div>
        <input
          type="text"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={() => {
            dispatch({ type: "ADD_TASK", task: newTask });
            setNewTask("");
          }}
        >
          Add Task
        </button>
      </div>
      <TaskList />
    </TaskContext.Provider>
  );
}

export default App;
