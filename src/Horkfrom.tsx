// Todolist.tsx 

import { useState } from "react"; 
import { useForm } from "react-hook-form"; 

type Task = { 
    title: string; 
    type: string; 
    dueDate: string; 
}; 

export default function TodoApp() { 
    const [tasks, setTasks] = useState<Task[]>([]); 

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
        setTasks((prev) => [...prev, data]); 
        reset(); 
    }; 

    return ( 
        <div>
            <header>
                <h1>My To-do List</h1>
            </header>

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

            <ul>
                {tasks.map((task, idx) => (
                    <li key={idx}>
                        {task.title}
                    </li>
                ))}
            </ul>
        </div>
    ); 
} 
