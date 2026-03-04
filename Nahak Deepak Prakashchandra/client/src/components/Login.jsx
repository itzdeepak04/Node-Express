import React, { useState } from "react";
import API, { setAuthToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken }){
  const [form, setForm] = useState({ email:'', password:'' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', form);
      setAuthToken(res.data.token);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      nav('/');
    }catch(e){ setErr(e.response?.data?.message || 'Login failed'); }
  }

  return (
    <div className="col-md-6 offset-md-3">
      <h1>Login</h1>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input type="password" className="form-control mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
