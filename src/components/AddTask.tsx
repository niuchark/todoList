import{ useState, useContext,useRef } from "react"
import type { Action } from "../type"
import { TaskDispatchContext } from "../TasksContext"
import type { Dispatch } from "react"

export default function AddTask({}) {
    
    const [TaskContent, setTaskContent] = useState('')
    let id = useRef(1)

    const taskDispatch: Dispatch<Action> = useContext(TaskDispatchContext)
    const onAddTask = () => {
        if(TaskContent.trim() === '') {
            return
        }
        taskDispatch({
            type: 'add',
            id: id.current++,
            content: TaskContent
        })
        setTaskContent('')
    }
    return(
        <div className="add-task">
            <input type="text" placeholder="请输入任务名称" value={TaskContent} onChange={(e) => setTaskContent(e.target.value)}/>
            <button onClick={onAddTask}>添加任务</button>
        </div>
    )
}