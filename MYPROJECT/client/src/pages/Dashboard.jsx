import React from 'react'
import { useTokenContext } from '../context/TokenContext'
import Login from './Login';

function Dashboard() {
    const [token,setToken]=useTokenContext();
  return (
    <>
    {token ? <h1>Dashboard</h1> : <Login/>}
    </>
  )
}

export default Dashboard