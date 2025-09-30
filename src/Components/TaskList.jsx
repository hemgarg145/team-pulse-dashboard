// src/components/TaskList.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementProgress, decrementProgress } from '../redux/slices/membersSlice';

const TaskList = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector(state => state.role);
  const teamMembers = useSelector(state => state.members.teamMembers);

  const currentUserTasks = teamMembers.find(member => member.name === currentUser)?.tasks || [];

  const handleIncrement = (taskId) => {
    const memberId = teamMembers.find(member => member.name === currentUser)?.id;
    dispatch(incrementProgress({ memberId, taskId }));
  };

  const handleDecrement = (taskId) => {
    const memberId = teamMembers.find(member => member.name === currentUser)?.id;
    dispatch(decrementProgress({ memberId, taskId }));
  };

  return (
    <div className="task-list-container">
      <h3>Your Tasks</h3>
      <div className="task-list">
        {currentUserTasks.length === 0 ? (
          <p>No tasks assigned yet.</p>
        ) : (
          currentUserTasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-details">
                <h4>{task.title}</h4>
                <p>Due Date: {task.dueDate}</p>
              </div>
              <div className="task-progress">
                <div className="progress-bar-container">
                  <div
                    className="progress-bar"
                    style={{ width: `${task.progress}%` }}
                  ></div>
                  <span className="progress-text">{task.progress}%</span>
                </div>
                <div className="progress-controls">
                  <button onClick={() => handleDecrement(task.id)}>-</button>
                  <button onClick={() => handleIncrement(task.id)}>+</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;