import { useContext } from "react";
import { TaskContext } from "../utils/taskContext";

export const Task = ({ task, index }) => {
  const { dispatch } = useContext(TaskContext);

  return (
    <>
      <li style={{ textDecoration: task.done ? "line-through" : "none" }}>
        <input
          type="checkbox"
          checked={task.done}
          onClick={() => {
            dispatch({
              type: "UPDATE_TASK",
              index: index,
              newTask: { ...task, done: !task.done },
            });
          }}
        />
        <span>{task.label}</span>
      </li>
    </>
  );
};
