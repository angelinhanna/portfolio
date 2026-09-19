import React, { createContext, useContext, useState, useEffect } from 'react';

const RecruiterModeContext = createContext();

export const RecruiterModeProvider = ({ children }) => {
  const [isRecruiterMode, setIsRecruiterMode] = useState(() => {
    const saved = localStorage.getItem('recruiterMode');
    return saved === 'true';
  });

  const toggleRecruiterMode = () => setIsRecruiterMode(prev => !prev);

  return (
    <RecruiterModeContext.Provider value={{ isRecruiterMode, toggleRecruiterMode, setIsRecruiterMode }}>
      {children}
    </RecruiterModeContext.Provider>
  );
};

export const useRecruiterMode = () => useContext(RecruiterModeContext);
