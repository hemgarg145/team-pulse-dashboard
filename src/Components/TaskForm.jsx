// src/components/TaskForm.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { assignTask } from '../redux/slices/membersSlice';

const TaskForm = () => {
  const dispatch = useDispatch();
  const teamMembers = useSelector(state => state.members.teamMembers);

  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedMemberId && taskTitle && dueDate) {
      dispatch(assignTask({ memberId: selectedMemberId, taskTitle, dueDate }));
      // Reset form fields
      setSelectedMemberId('');
      setTaskTitle('');
      setDueDate('');
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <div className="task-form-container">
      <h3>Assign a New Task</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Member:</label>
          <select
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
          >
            <option value="">-- Select --</option>
            {teamMembers.map(member => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Task Title:</label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Due Date:</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <button type="submit">Assign Task</button>
      </form>
    </div>
  );
};

export default TaskForm;