import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import FilterTabs from "./components/FilterTabs";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");

    const addTask = (text) => {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
        };
        setTasks([...tasks, newTask]);
    };
    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };
    const deleteTask = (id) => {
        setTasks(tasks.filter((task) =>
            task.id !== id));
    };
    const filteredTasks = tasks.filter((task) =>{
        if (filter === "completed") return task.completed;
        if (filter === "pending") return ! task.completed;
        return true;
    });
    
    return (
        <div className="container">
            <h1>Task Management Dashboard</h1>
            <AddTask addTask={addTask} />
            <FilterTabs setFilter={setFilter} />
            <TaskList
               tasks={filteredTasks}
               toggleTask={toggleTask}
               deleteTask={deleteTask}
            />
            <p className="count">
                total: {tasks.length} | completed:{" "}
                {tasks.filter((t) => t.completed).length} | pending:{" "}
                {tasks.filter((t) => !t.completed).length}
            </p>
        </div>
    );
}

export default App;
