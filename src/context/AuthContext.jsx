import { createContext,useContext,useState } from 'react';
const AuthContext=createContext();
export function AuthProvider({children}){const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('kharcha-user')||'null'));const login=(data)=>{const next={name:data.name||'Aarav Mehta',email:data.email};setUser(next);localStorage.setItem('kharcha-user',JSON.stringify(next))};const logout=()=>{setUser(null);localStorage.removeItem('kharcha-user')};return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>};export const useAuth=()=>useContext(AuthContext);
