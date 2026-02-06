
import React from 'react';

interface DarkModeToggleProps {
  darkMode: boolean;
  toggle: () => void;
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ darkMode, toggle }) => {
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm border border-slate-200 dark:border-slate-700"
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <i className="fas fa-sun text-lg text-yellow-500"></i>
      ) : (
        <i className="fas fa-moon text-lg text-slate-500"></i>
      )}
    </button>
  );
};

export default DarkModeToggle;
