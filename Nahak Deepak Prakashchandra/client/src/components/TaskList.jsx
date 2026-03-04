import React from "react";
import API from "../api";

function TaskItem({ t, onChange }){
  async function toggle(){
    await API.put('/tasks/' + t._id, { completed: !t.completed });
    onChange();
  }
  async function remove(){
    if(!window.confirm('Delete task?')) return;
    await API.delete('/tasks/' + t._id);
    onChange();
  }
  async function edit(){
    const title = prompt('Edit title', t.title);
    if(title === null) return;
    await API.put('/tasks/' + t._id, { title });
    onChange();
  }
  return (
    <div className={"card mb-2 " + (t.completed ? 'bg-light' : '')}>
      <div className="card-body d-flex justify-content-between align-items-start">
        <div>
          <h6 style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</h6>
          <div><small>{t.category} • {t.priority} • Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</small></div>
          <div><small>Created: {new Date(t.createdAt).toLocaleString()}</small></div>
        </div>
        <div>
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={toggle}>{t.completed ? 'Undo' : 'Complete'}</button>
          <button className="btn btn-sm btn-secondary me-2" onClick={edit}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={remove}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default function TaskList({ tasks, onChange }){
  if(!tasks || tasks.length === 0) return <div>No tasks yet</div>;
  return (
    <>
      {tasks.map(t => <TaskItem key={t._id} t={t} onChange={onChange} />)}
    </>
  );
}
