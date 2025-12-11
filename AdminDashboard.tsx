import React,{useState} from 'react';
import {createShow} from '../api/api';
import {useShows} from '../contexts/ShowsContext';
export default function AdminDashboard(){
  const {refresh}=useShows();
  const [name,setName]=useState('');const [start,setStart]=useState('');const[s,setS]=useState('');
  const submit=async(e)=>{e.preventDefault();await createShow({name,startTime:start,totalSeats:Number(s)});refresh();};
  return <form onSubmit={submit}><h2>Create Show</h2>
    <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
    <input placeholder="StartTime" value={start} onChange={e=>setStart(e.target.value)}/>
    <input placeholder="Seats" value={s} onChange={e=>setS(e.target.value)}/>
    <button>Create</button>
  </form>;
}