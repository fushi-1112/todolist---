// src/TaskForm.tsx
import { useForm } from "react-hook-form";
import { useTaskStore } from "./useTaskStore";
import type { Task } from "./useTaskStore";

export default function TaskForm() {
  const addTask = useTaskStore((state) => state.addTask);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Task>({
    defaultValues: { title: "", type: "", dueDate: "" },
  });

  const onAdd = (data: Task) => {
    if (!data.title.trim()) return;
    addTask(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onAdd)} noValidate>
      <input
        placeholder="งานที่ต้องทำ"
        {...register("title", { required: "กรุณากรอกชื่องาน" })}
      />
      {errors.title && (
        <span style={{ color: "red" }}>{errors.title.message}</span>
      )}
      <button type="submit">เพิ่มงาน</button>
    </form>
  );
}
