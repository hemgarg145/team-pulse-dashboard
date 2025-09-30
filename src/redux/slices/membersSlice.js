// src/redux/slices/membersSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  teamMembers: [
    {
      id: '1',
      name: 'John Doe',
      status: 'Working',
      tasks: [
        { id: 't1', title: 'Complete Frontend Assignment', dueDate: '2025-10-15', progress: 50 },
        { id: 't2', title: 'Prepare for Team Meeting', dueDate: '2025-10-01', progress: 100 },
      ],
    },
    { id: '2', name: 'Jane Smith', status: 'Offline', tasks: [] },
    { id: '3', name: 'Peter Jones', status: 'Break', tasks: [] },
  ],
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    updateMemberStatus: (state, action) => {
      const { memberId, newStatus } = action.payload;
      const member = state.teamMembers.find(member => member.id === memberId);
      if (member) {
        member.status = newStatus;
      }
    },
    incrementProgress: (state, action) => {
      const { memberId, taskId } = action.payload;
      const member = state.teamMembers.find(member => member.id === memberId);
      if (member) {
        const task = member.tasks.find(task => task.id === taskId);
        if (task && task.progress < 100) {
          task.progress += 10;
        }
      }
    },
    decrementProgress: (state, action) => {
      const { memberId, taskId } = action.payload;
      const member = state.teamMembers.find(member => member.id === memberId);
      if (member) {
        const task = member.tasks.find(task => task.id === taskId);
        if (task && task.progress > 0) {
          task.progress -= 10;
        }
      }
    },
    assignTask: (state, action) => {
      const { memberId, taskTitle, dueDate } = action.payload;
      const member = state.teamMembers.find(member => member.id === memberId);
      if (member) {
        const newTask = {
          id: Date.now().toString(), // A simple unique ID for the new task
          title: taskTitle,
          dueDate: dueDate,
          progress: 0,
        };
        member.tasks.push(newTask);
      }
    },
  },
});

export const { updateMemberStatus, incrementProgress, decrementProgress, assignTask } = membersSlice.actions;
export default membersSlice.reducer;