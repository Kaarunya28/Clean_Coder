import { useEffect, useState, React } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import axios from 'axios';

const Base_url = import.meta.env.VITE_BASE_URL;
function App() {
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  // Fetch tasks from backend on load

  useEffect(() => {
    axios.get(Base_url)
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAddTask = (taskText) => {
    axios.post(Base_url, { text: taskText })
      .then(res => setTasks([...tasks, res.data]))
      .catch(err => console.error(err));
  };

  const handleDeleteTask = (indexToDelete) => {
    const taskId = tasks[indexToDelete].id;
    axios.delete(`${Base_url }/${taskId}`)
      .then(() => {
        const updatedTasks = tasks.filter((_, i) => i !== indexToDelete);
        setTasks(updatedTasks);
      })
      .catch(err => console.error(err));
  };

  const handleToggleTask = (index) => {
    const task = tasks[index];
    const updated = { ...task, isdone: !task.isdone };

    axios.put(`${Base_url}/${task.id}`, updated)
      .then(res => {
        const updatedTasks = tasks.map((t, i) => i === index ? res.data : t);
        setTasks(updatedTasks);
      })
      .catch(err => console.error(err));
  };


  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  const handleEditChange = (text) => {
    setEditText(text);
  };

const handleSaveEdit = () => {
  const task = tasks[editIndex];
  const trimmedText = editText.trim();

  if (trimmedText === '') {
    handleDeleteTask(editIndex);
    return;
  }

  axios.put(`${Base_url}/${task.id}`, {
    ...task,
    text: trimmedText,
  }).then(res => {
    const updatedTasks = tasks.map((t, i) => i === editIndex ? res.data : t);
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditText('');
  }).catch(err => console.error(err));
};



  // ... JSX return unchanged


  return(
    <div className="app-container">
      <div className="todo-box">
        <h1 className="todo-title">My ToDo App</h1>
        <div className="task-input">
          <AddTask onAdd={handleAddTask} />
        </div>
        <div className="task-list">
          <TaskList
            tasks = {tasks}
            onDelete = {handleDeleteTask}
            onToggle = {handleToggleTask}
            onEditClick = {handleEditClick}
            onEditChange = {handleEditChange}
            onSaveEdit = {handleSaveEdit}
            editIndex = {editIndex}
            editText = {editText}
          />
        </div>
      </div>
    </div>


  );
}

export default App; 
