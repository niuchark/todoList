import AddTask from "./components/AddTask"
import TaskList from "./components/TaskList"
import { TaskProvider } from "./TasksContext"
function App() {
  return (
    <TaskProvider>
      <h2>宁采柯的日本行清单</h2>
      <AddTask></AddTask>
      <TaskList></TaskList>
    </TaskProvider>
  )
}

export default App
