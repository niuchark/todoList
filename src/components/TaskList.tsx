import TaskItem from "./TaskItem"
import { useContext } from "react"
import { TaskContext } from "../TasksContext"
import type { Task } from "../type"

export default function TaskList() {
    const taskList = useContext(TaskContext)
    return (
        <ul className="task-list">
            {taskList.map((task: Task) => (
                <li key={task.id}>
                    <TaskItem task={task} />
                </li>
            ))}
        </ul>
    )
}
