import { createContext } from "react";
import { useReducer } from "react";
import type { ReactNode } from "react";
import type { Task, Action } from "./type";

export const TaskContext = createContext<Array<Task>>([]);
export const TaskDispatchContext = createContext<React.Dispatch<Action>>(() => {});

export function TaskProvider({ children }: { children: ReactNode }) {

    const taskReducer = (taskList: Array<Task>, action: Action): Array<Task> => {
        switch (action.type) {
            case 'add':
                return [
                    ...taskList, {
                        id: action.id,
                        content: action.content,
                        isDone: false
                    }
                ];
            case 'remove':
                return taskList.filter(task => task.id !== action.id);
            case 'change':
                return taskList.map(task =>
                    task.id === action.id ? { ...task, content: action.content, isDone: action.isDone } : task
                );
            default:
                return taskList;
        }
    };
    
    const [taskList, taskDispatch] = useReducer(taskReducer, []);

    return (
        <TaskContext value={taskList}>
            <TaskDispatchContext value={taskDispatch}>
                { children }
            </TaskDispatchContext>
        </TaskContext>
    )

}