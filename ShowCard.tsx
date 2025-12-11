import React from 'react';
import {Link} from 'react-router-dom';
export default function ShowCard({show}){
  return <div style={{border:'1px solid #ccc',padding:12}}>
    <h3>{show.name}</h3>
    <p>{new Date(show.startTime).toLocaleString()}</p>
    <Link to={'/booking/'+show.id}>Book</Link>
  </div>;
}