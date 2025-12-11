import React from 'react'; 
import {useShows} from '../contexts/ShowsContext';
import ShowCard from '../components/ShowCard';
export default function Home(){
  const {shows,loading}=useShows();
  if(loading)return <>Loading...</>;
  return <div><h1>Shows</h1>{shows.map(s=><ShowCard key={s.id} show={s}/>)}</div>;
}