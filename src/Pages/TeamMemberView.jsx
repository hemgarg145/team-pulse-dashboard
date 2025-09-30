// src/pages/TeamMemberView.jsx
import React from 'react';
import StatusSelector from '../Components/StatusSelector';
import TaskList from '../Components/TaskList';
const TeamMemberView = () => {
  return (
   <div className="team-member-view">
      <h2>Team Member Dashboard</h2>
      <div className="card"> {/* Wrap the status selector */}
        <StatusSelector />
      </div>
      <div className="card"> {/* Wrap the task list */}
        <TaskList />
      </div>
    </div>
  );
};

export default TeamMemberView;