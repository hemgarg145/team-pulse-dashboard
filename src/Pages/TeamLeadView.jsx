// src/pages/TeamLeadView.jsx
import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import TaskForm from '../Components/TaskForm';
import MemberCard from '../Components/MemberCard';

const TeamLeadView = () => {
  const teamMembers = useSelector(state => state.members.teamMembers);
  
  // Local state for filter and sort options
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

  // Memoized selector for filtered and sorted members
  const filteredAndSortedMembers = useMemo(() => {
    let filteredList = teamMembers;
    
    // 1. Filtering by status
    if (filterStatus !== 'All') {
      filteredList = teamMembers.filter(member => member.status === filterStatus);
    }

    // 2. Sorting by number of active tasks
    const sortedList = [...filteredList].sort((a, b) => {
      const aActiveTasks = a.tasks.filter(task => task.progress < 100).length;
      const bActiveTasks = b.tasks.filter(task => task.progress < 100).length;

      if (sortOrder === 'asc') {
        return aActiveTasks - bActiveTasks;
      } else {
        return bActiveTasks - aActiveTasks;
      }
    });

    return sortedList;
  }, [teamMembers, filterStatus, sortOrder]);

  const handleStatusFilterChange = (e) => {
    setFilterStatus(e.target.value);
  };

  const handleSortToggle = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="team-lead-view">
      <h2>Team Lead Dashboard</h2>
      <div className="dashboard-content">
        <div className="task-assignment-section card">
          <TaskForm />
        </div>
        <div className="member-status-section card">
          <div className="status-controls">
            <h3>Team Member Status</h3>
            <div className="controls">
                <label>Filter by Status:</label>
                <select value={filterStatus} onChange={handleStatusFilterChange}>
                    <option value="All">All</option>
                    <option value="Working">Working</option>
                    <option value="Break">Break</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Offline">Offline</option>
                </select>
                <button onClick={handleSortToggle}>
                    Sort by Tasks ({sortOrder === 'asc' ? 'Ascending' : 'Descending'})
                </button>
            </div>
          </div>
          <div className="member-list-container">
            {filteredAndSortedMembers.length > 0 ? (
                filteredAndSortedMembers.map(member => (
                    <MemberCard key={member.id} member={member} />
                ))
            ) : (
                <p>No members found with the selected status.</p>
            )}
          </div>
    
        </div>
      </div>
    </div>
  );
};

export default TeamLeadView;