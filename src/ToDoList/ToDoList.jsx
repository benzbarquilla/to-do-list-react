import { useState } from "react";
import styles from "./ToDoList.module.css";

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  function addTask() {
    if (newTask.trim() !== "") {
      //use javascript trim to remove whitespaces then checker to see if kung dli empty string ayha ra mag add task
      setTasks((t) => [...t, newTask]); //use updater function
      setNewTask("");
    }
  }
  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks]; //spread the current array
      //use array destructuring to swap the two array
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }
  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      //if task is already down do not move
      const updatedTasks = [...tasks]; //spread the current array
      //use array destructuring to swap the two array
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className={styles.toDoList}>
      <h1>To-Do-List</h1>
      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className={styles.addButton} onClick={addTask}>
          Add
        </button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            {" "}
            <span className="text">{task}</span>
            <button
              className={styles.deleteButton}
              onClick={() => deleteTask(index)}
            >
              <i class="fa-solid fa-trash"></i>
            </button>
            <button
              className={styles.moveButton}
              onClick={() => moveTaskUp(index)}
            >
              <i class="fa-solid fa-angle-up"></i>{" "}
            </button>
            <button
              className={styles.moveButton}
              onClick={() => moveTaskDown(index)}
            >
              <i class="fa-solid fa-angle-down"></i>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
