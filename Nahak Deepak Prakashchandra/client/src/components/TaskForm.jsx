import React, { useState } from "react";
import API from "../api";

export default function TaskForm({ onSaved, existing }){
  const [form, setForm] = useState(existing || {
    title: '', description: '', category: 'Work', priority: 'Medium', dueDate: ''
  });
  const [err, setErr] = useState('');

  async function submit(e){
    e.preventDefault();
    try{
      if(existing && existing._id){
        await API.put('/tasks/' + existing._id, form);
      } else {
        await API.post('/tasks', form);
      }
      setForm({ title:'', description:'', category:'Work', priority:'Medium', dueDate:'' });
      onSaved();
    }catch(e){ setErr('Save failed'); }
  }

  return (
    <div className="card p-3 mb-3">
      <h5>{existing ? 'Edit Task' : 'Create Task'}</h5>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <input required className="form-control mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <textarea className="form-control mb-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <div className="row">
          <div className="col"><select className="form-select mb-2" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}><option>Work</option><option>Personal</option><option>Study</option><option>Other</option></select></div>
          <div className="col"><select className="form-select mb-2" value={form.priority} onChange={e=>setForm({...form, priority:e.target.value})}><option>High</option><option>Medium</option><option>Low</option></select></div>
          <div className="col"><input type="date" className="form-control mb-2" value={form.dueDate ? form.dueDate.split('T')[0] : form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} /></div>
        </div>
        <button className="btn btn-success">{existing ? 'Save' : 'Add Task'}</button>
      </form>
    </div>
  );
}
