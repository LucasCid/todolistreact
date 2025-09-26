import React from 'react';

const Task = ({ task, onToggle }) => {
  return (
    <div 
      className={`task roundBorder ${task.done ? 'done' : ''}`}
      onClick={onToggle}
    >
      {task.text}
    </div>
  );
};

export default Task;