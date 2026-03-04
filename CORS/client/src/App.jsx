import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

function App() {
  const [val,setVal]=useState([]);
  async function fetchData()
  {
    try{
    let response =await fetch('http://localhost:8000');
    let data=await response.json();
    setVal(data)
    }
    catch(error)
    {
      setVal({name:error.message});
    }
  }

  useEffect(()=>{
    fetchData();
  },[]);
  return (
    <>
    {val.map((ele,i)=><h1 key={i}>{ele.name}</h1>)}
    </>
  )
}

export default App;