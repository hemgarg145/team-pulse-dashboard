// src/App.js
import React from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import Dashboard from './Pages/Dashboard';

function App() {
  const { isDarkMode } = useSelector((state) => state.theme);

  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : ''}`}>
      <Dashboard />
    </div>
  );
}

export default App;