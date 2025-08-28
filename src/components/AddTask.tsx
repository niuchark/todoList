import{ useState, useContext,useRef } from "react"
import type { Action } from "../type"
import { TaskDispatchContext } from "../TasksContext"
import type { Dispatch } from "react"

export default function AddTask({}) {
    
    const [taskName, setTaskName] = useState('')
    let id = useRef(0)

    const taskDispatch: Dispatch<Action> = useContext(TaskDispatchContext)
    const onAddTask = () => {
        taskDispatch({
            type: 'add',
            id: id.current++,
            content: taskName
        })
    }
    return(
        <div>
            <input type="text" placeholder="请输入任务名称" value={taskName} onChange={(e) => setTaskName(e.target.value)}/>
            <button onClick={onAddTask}>添加任务</button>
        </div>
    )
}