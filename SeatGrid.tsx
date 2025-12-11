import React,{useState,useEffect,useRef} from 'react';
export default function SeatGrid({totalSeats,onSelectionChange}){
  const[selected,setSel]=useState([]);const ref=useRef(null);
  useEffect(()=>{onSelectionChange(selected)},[selected]);
  useEffect(()=>{let c=ref.current;if(!c)return;let seats=c.querySelectorAll('.seat');
    seats.forEach(s=>s.classList.remove('selected'));
    selected.forEach(i=>{let el=c.querySelector(`[data-i="${i}"]`); if(el)el.classList.add('selected');});
  },[selected]);
  return <div ref={ref} style={{display:'grid',gridTemplateColumns:'repeat(8,40px)',gap:8}}>
    {Array.from({length:totalSeats},(_,i)=>
      <div className="seat" data-i={i} key={i}
        onClick={()=>setSel(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])}
        style={{border:'1px solid #ccc',width:40,height:40,textAlign:'center',cursor:'pointer'}}>{i+1}
      </div>)}
    <style>{`.seat.selected{background:#bde4ff}`}</style>
  </div>;
}