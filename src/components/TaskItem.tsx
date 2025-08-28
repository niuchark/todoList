import { useContext } from "react"
import { TaskContext } from "../TasksContext"
import type { Task } from "../type"
export default function TaskItem() {
    const taskList = useContext(TaskContext)
    return (
        <ul>
            {taskList.map((task: Task) => (
                <li key={task.id}>{task.content}</li>
            ))}
        </ul>
    )
}