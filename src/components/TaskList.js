import React from 'react';
import Task from './Task';

const TaskList = ({ tasks, onToggleTask }) => {
  return (
    <div id="tasksContainer">
      {tasks.map(task => (
        <Task 
          key={task.id} 
          task={task} 
          onToggle={() => onToggleTask(task.id)} 
        />
      ))}
    </div>
  );
};

export default TaskList;