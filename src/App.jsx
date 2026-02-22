import { useState } from 'react'

import TaskInput from './TaskInput'

function App() {
    const [tasks, setTasks] = useState(0)

    const addTask = (text) => {
        if (!text.trim()) return;
        const newTask = {
            id: crypto.randomUUID(),
            text: text
        };

        setTasks((prevTasks) => [...prevTasks, newTask]);
    };

    return (
        <div className="container">
            <h2>Task Manager</h2>

            <TaskInput addTask={addTask}/>

            <ul>
                {tasks.map((task) => (
                    <li key = {task.id}>
                        {task.text}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App; 