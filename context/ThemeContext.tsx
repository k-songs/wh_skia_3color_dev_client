import React, { createContext, useContext, useState } from 'react';

export type ThemeType = 'pink' | 'blue' | 'sunset';

export const colorThemes = {
  pink: ["#ff9a9e", "#fecfef", "#fecfef"],        // 현재 붉은 계통
  blue: ["#e0c3fc", "#9bb5ff", "#74b9ff"],       // 보라/블루 계통
  sunset: ["#ffecd2", "#fcb69f", "#ff8a80"],     // 오렌지/코랄 계통
};

const ThemeContext = createContext<{
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}>({
  theme: 'pink',
  setTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>('pink');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);