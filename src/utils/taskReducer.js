export const taskReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask = {
        label: action.task,
        done: false,
      };

      const newTasks = JSON.stringify([...state, newTask]);
      localStorage.setItem("tasks", newTasks);
      return newTasks;
    }
    case "REMOVE_TASK": {
      const removedTask = state.find((_, index) => index === action.index);
      localStorage.setItem("tasks", JSON.stringify(removedTask));
      return removedTask;
    }
    case "UPDATE_TASK": {
      const updatedTasks = state.map((task, index) =>
        index === action.index ? action.newTask : task,
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
  }
};
