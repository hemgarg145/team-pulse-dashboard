// src/components/MemberCard.jsx
import React from 'react';

const MemberCard = ({ member }) => {
  return (
    <div className="member-card">
      <div className="member-info">
        <h4>{member.name}</h4>
        <span className={`status-badge ${member.status.toLowerCase()}`}>
          {member.status}
        </span>
      </div>
      <div className="member-details">
        <p><strong>Tasks:</strong> {member.tasks.length}</p>
      </div>
    </div>
  );
};

export default MemberCard;