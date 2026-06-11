import { createContext, useContext, useState } from 'react';

const DevModeContext = createContext(null);

export const DevModeProvider = ({ children }) => {
  const [devMode, setDevMode] = useState(false);

  return (
    <DevModeContext.Provider value={{ devMode, setDevMode }}>
      {children}
    </DevModeContext.Provider>
  );
};

export const useDevMode = () => {
  const ctx = useContext(DevModeContext);
  if (!ctx) throw new Error('useDevMode must be inside DevModeProvider');
  return ctx;
};
