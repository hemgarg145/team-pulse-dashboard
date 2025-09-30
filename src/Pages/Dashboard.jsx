// src/pages/Dashboard.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import Header from '../Components/Header'; // Import the new header component
import TeamLeadView from './TeamLeadView';
import TeamMemberView from './TeamMemberView';

const Dashboard = () => {
  const { currentRole } = useSelector((state) => state.role);

  return (
    <div className="dashboard-layout">
      <Header />
      {currentRole === 'lead' ? <TeamLeadView /> : <TeamMemberView />}
      
    </div>
  );
};

export default Dashboard;