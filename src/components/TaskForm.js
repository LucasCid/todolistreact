import React, { useState } from 'react';

const TaskForm = ({ onAddTask, onOrderTasks, onDeleteCompleted }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(taskText);
    setTaskText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Nueva tarea" 
        className="roundBorder"
      />
      <button type="submit" className="addTaskButton">+</button>
      <button type="button" className="orderButton roundBorder" onClick={onOrderTasks}>
        Ordenar
      </button>
      <button type="button" className="deleteAllButton roundBorder" onClick={onDeleteCompleted}>
        <i className="fa-solid fa-trash"></i>
      </button>
    </form>
  );
};

export default TaskForm;