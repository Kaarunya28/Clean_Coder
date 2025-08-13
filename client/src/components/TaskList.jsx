import React from 'react';

function TaskList({tasks, onDelete, onToggle, onEditClick, onEditChange, onSaveEdit, editIndex, editText}) {
    return (
        
        <ul className="task-list-wrapper">
            {tasks.map((task, index) => (
                <li key={index} className="task-item">
                <div className = "flex-1">
                    {

/*         If the current task is being edited → show an <input> box If not → show the <span> (normal task text that can be toggled) */

                        editIndex === index ?
                        (
                            <input
                                type = "text"
                                value = {editText} //	Binds the input value to the editText state (controlled input)
                                onChange = {(e) => onEditChange(e.target.value)}
                                className = "task-input w-full mr-2"
                                onKeyDown = {(e) => {if (e.key === 'Enter') onSaveEdit();}}
                                />    
                        ):(
                        <span
                            onClick={() => onToggle(index)}
                            className={`task-text ${task.isDone ? 'task-done' : ''}`}
                        >
                            {task.text}
                        </span>
                        )
                    }

                    <div className="task">

                        <p className="text-xs text-gray-500 mt-1 ml-2">
                        Added on: {task.created_at ? new Date(task.created_at).toLocaleString() : 'Unknown'}
                        </p>

                    </div>


                </div>

                



                {
                    editIndex === index ?
                        (<button onClick ={onSaveEdit} className = "add-button">Save</button>)
                        :
                        (<button onClick = {() => onEditClick(index)} className = "add-button">Edit</button>)
                }
                <button onClick={() => onDelete(index)} className="delete-button">
                    Delete
                </button>
                </li>
            ))}
        </ul>
        
    );
}
export default TaskList;
