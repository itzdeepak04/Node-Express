import React from 'react'
import { useState } from 'react';

function Login() {
    const [val,setVal]=useState({email:'',password:''});
    function handleData(e)
    {
        setVal({...val,[e.target.name]:e.target.value});
    }

    function handleSubmit(e)
    {
        e.preventDefault();
        if(!val.email)
        {
            
        }
    }
  return (
    <>
    <form onSubmit={handleSubmit}>
        <input name='email' type="text" value={val.email} onChange={handleData} placeholder='Enter your email'/> <br /> <br />
        <input name='password' type="text" value={val.password} onChange={handleData} placeholder='Enter your password'/> <br /> <br />
        <button type='submit'>Submit</button>
    </form>
    </>
  )
}

export default Login;