// src/TaskList.tsx
import { useTaskStore } from "./useTaskStore";

export default function TaskList() {
  const { tasks, removeTask } = useTaskStore();

  return (
    <ul>
      {tasks.map((task, idx) => (
        <li key={idx}>
          {task.title}
          <button onClick={() => removeTask(idx)}>ลบ</button>
        </li>
      ))}
    </ul>
  );
}
