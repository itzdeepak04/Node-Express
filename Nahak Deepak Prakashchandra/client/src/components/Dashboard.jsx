import React, { useEffect, useState } from "react";
import API, { setAuthToken } from "../api";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function Dashboard({ token, setToken }){
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('dueDate');

  useEffect(()=>{
    if(token) setAuthToken(token);
    load();
  }, [token, filter]);

  async function load(){
    const res = await API.get('/tasks?sortBy=' + filter);
    setTasks(res.data);
  }

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <h4>Your Tasks</h4>
        <div>
          <select value={filter} onChange={e=>setFilter(e.target.value)} className="form-select">
            <option value="dueDate">Sort by Due Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>

      <TaskForm onSaved={load} />
      <hr />
      <TaskList tasks={tasks} onChange={load} />
    </div>
  );
}
