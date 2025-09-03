import { useContext } from "react";
import { Task } from "./Task";
import { TaskContext } from "../utils/taskContext";
export const TaskList = () => {
  const { tasks } = useContext(TaskContext);
  return (
    <>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <Task key={task.label.concat(index)} index={index} task={task} />
        ))}
      </ul>
    </>
  );
};
