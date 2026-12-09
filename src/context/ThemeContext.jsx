import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext();
export function ThemeProvider({ children }) {
 const [theme,setTheme]=useState(()=>localStorage.getItem('kharcha-theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
 useEffect(()=>{document.documentElement.classList.toggle('dark',theme==='dark');localStorage.setItem('kharcha-theme',theme)},[theme]);
 return <ThemeContext.Provider value={{theme,setTheme,toggleTheme:()=>setTheme(t=>t==='dark'?'light':'dark')}}>{children}</ThemeContext.Provider>
}
export const useTheme=()=>useContext(ThemeContext);
