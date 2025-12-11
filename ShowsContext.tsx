import React,{createContext,useContext,useEffect,useState} from 'react';
import {getShows} from '../api/api';
const C=createContext(null);
export const ShowsProvider=({children})=>{
  const[shows,setShows]=useState([]);const[loading,setL]=useState(false);
  const refresh=async()=>{setL(true);setShows(await getShows());setL(false);};
  useEffect(()=>{refresh()},[]);
  return <C.Provider value={{shows,loading,refresh}}>{children}</C.Provider>;
};
export const useShows=()=>useContext(C);