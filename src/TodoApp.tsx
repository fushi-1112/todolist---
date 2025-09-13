// src/TodoApp.tsx
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function TodoApp() {
  return (
    <div>
      <header>
        <h1>My To-do List</h1>
      </header>
      <TaskForm />
      <TaskList />
    </div>
  );
}
