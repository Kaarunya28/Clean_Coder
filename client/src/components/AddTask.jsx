import React, {useState} from 'react';
function AddTask({onAdd}){
    const [task,setTask] = useState("");

    const handleAdd = () => {
        if(task.trim() !== ''){
            onAdd(task);
            setTask('');
        }
    };
    return (

        <div className="task-input-container">
            <input
                type="text"
                placeholder="Enter a task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdd();
                }}
                className="task-input"
            />
            <button onClick={handleAdd} className="add-button">
                Add Task
            </button>
    </div>

    );
}
export default AddTask; 
