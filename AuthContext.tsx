import React, {createContext, useContext, useState} from 'react';
const C = createContext(null);
export const AuthProvider = ({children}) => {
  const [role,setRole]=useState(null);
  return <C.Provider value={{role,loginAs:setRole,logout:()=>setRole(null)}}>{children}</C.Provider>;
};
export const useAuth=()=>useContext(C);