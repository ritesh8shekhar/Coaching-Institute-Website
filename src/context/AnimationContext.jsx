import React, { createContext, useState, useContext } from 'react';

const AnimationContext = createContext();

export function AnimationProvider({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <AnimationContext.Provider value={{ isLoaded, completeLoading: () => setIsLoaded(true) }}>
      {children}
    </AnimationContext.Provider>
  );
}

export const useAnimation = () => useContext(AnimationContext);