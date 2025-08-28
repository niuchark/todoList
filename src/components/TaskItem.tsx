import type { Task } from "../type"
import { useContext, useState } from "react"
import { TaskDispatchContext } from "../TasksContext"
export default function TaskItem({ task }: { task: Task }) {
    const [isEditing, setIsEditing] = useState(false)

    const [newContent, setNewContent] = useState(task.content)
    const [isChecked, setIsChecked] = useState(task.isDone)

    const taskDispatch = useContext(TaskDispatchContext)
    const handleDlete = () => {
        taskDispatch({
            type: 'remove',
            id: task.id,
        })
    }
    const handleSave = () => {
        taskDispatch({
            type: 'change',
            id: task.id,
            content: newContent,
            isDone: isChecked
        })
        setIsEditing(false)
    }
    return (
        <div className="task-item">
            <span>{task.id}. </span>
            {isEditing ? (
                <input value={newContent} onChange={e => setNewContent(e.target.value)} />
            ) : (
                task.content
            )}
            {task.isDone ? <span className="done">完成</span> : <span className="undone">未完成</span>}
            {isEditing ? (
                <>
                    <input type="checkbox" checked={isChecked} onChange={e => setIsChecked(e.target.checked)} />
                    <button onClick={handleSave}>保存</button>
                </>
            ) : (
                <button onClick={() => setIsEditing(true)}>编辑</button>
            )}
            <button onClick={handleDlete}>删除</button>
        </div>
    )
}