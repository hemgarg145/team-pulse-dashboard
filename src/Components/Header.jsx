// src/components/Header.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { switchRole, setUser } from '../redux/slices/roleSlice';
import { toggleDarkMode } from '../redux/slices/themeSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { currentRole, currentUser } = useSelector((state) => state.role);
  const { isDarkMode } = useSelector((state) => state.theme);
  const teamMembers = useSelector((state) => state.members.teamMembers);

  const handleRoleSwitch = () => {
    const newRole = currentRole === 'lead' ? 'member' : 'lead';
    dispatch(switchRole(newRole));
  };

  const handleUserChange = (e) => {
    dispatch(setUser(e.target.value));
  };

  // ADD THIS FUNCTION
  const handleThemeToggle = () => {
    dispatch(toggleDarkMode());
  };
  // END OF ADDITION

  return (
    <header className="app-header">
      <h2>Team Pulse Dashboard</h2>
      <div className="user-info">
        <select value={currentUser} onChange={handleUserChange}>
          {teamMembers.map(member => (
            <option key={member.id} value={member.name}>
              {member.name}
            </option>
          ))}
        </select>
        <span>({currentRole})</span>
        <button onClick={handleRoleSwitch} className="role-toggle-btn">
          Switch to {currentRole === 'lead' ? 'Team Member' : 'Team Lead'} View
        </button>
        <button onClick={handleThemeToggle} className="theme-toggle-btn">
          Toggle {isDarkMode ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </header>
  );
};

export default Header;