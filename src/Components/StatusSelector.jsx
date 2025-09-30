// src/components/StatusSelector.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateMemberStatus } from '../redux/slices/membersSlice';
import './StatusSelector.css';

const StatusSelector = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.role);
  const teamMembers = useSelector((state) => state.members.teamMembers);

  const currentUserData = teamMembers.find(member => member.name === currentUser);

  const handleStatusChange = (status) => {
    if (currentUserData) {
      dispatch(updateMemberStatus({ memberId: currentUserData.id, newStatus: status }));
    }
  };

  const statuses = ['Working', 'Break', 'Meeting', 'Offline'];

  return (
    <div className="status-selector">
      <h3>Update Your Status:</h3>
      <div className="status-buttons">
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => handleStatusChange(status)}
            className={`status-btn ${currentUserData?.status === status ? 'active' : ''}`}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StatusSelector;