import React,{useEffect,useState} from 'react';
import {useParams} from 'react-router-dom';
import {getShow,bookSeats} from '../api/api';
import SeatGrid from '../components/SeatGrid';
export default function BookingPage(){
  const {id}=useParams();
  const [show,setShow]=useState(null);const[sel,setSel]=useState([]);const[status,setStatus]=useState(null);
  useEffect(()=>{(async()=>setShow(await getShow(id)))()},[id]);
  const confirm=async()=>{setStatus('PENDING');try{let r=await bookSeats(id,sel);setStatus(r.status);}catch{setStatus('FAILED')}}; 
  if(!show)return <>Loading</>;
  return <div><h2>{show.name}</h2><SeatGrid totalSeats={show.totalSeats||40} onSelectionChange={setSel}/><button onClick={confirm}>Confirm</button><div>{status}</div></div>;
}