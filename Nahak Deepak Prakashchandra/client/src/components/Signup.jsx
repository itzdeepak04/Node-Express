import React, { useState } from "react";
import API, { setAuthToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup({ setToken }){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await API.post('/auth/signup', form);
      setAuthToken(res.data.token);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      nav('/');
    }catch(e){ setErr(e.response?.data?.message || 'Signup failed'); }
  }

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Sign up</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input type="password" className="form-control mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <button className="btn btn-primary">Create account</button>
      </form>
    </div>
  );
}
