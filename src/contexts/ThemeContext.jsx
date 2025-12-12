import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

const themes = {
  default: {
    "--primary": "#5E56E7",
    "--bg": "#ffffff",
    "--text": "#222",
    "--card-shadow": "0 2px 5px 0 rgba(211, 209, 238, 0.5)",
  },
};

export function ThemeProvider({ children }) {
  const [themeName] = useState("default");

  React.useEffect(() => {
    const root = document.documentElement;
    const t = themes[themeName];
    Object.keys(t).forEach((k) => root.style.setProperty(k, t[k]));
  }, []);

  return <ThemeContext.Provider value={{}}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
