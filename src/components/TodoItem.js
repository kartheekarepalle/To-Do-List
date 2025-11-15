import React, { useState } from 'react';

export default function TodoItem({ task, removeTask, toggleComplete, updateTask, tasks, setTasks }){
  const [subText, setSubText] = useState('');
  const overdue = task.due && new Date(task.due) < new Date() && !task.completed;

  function addSub(){
    if(!subText.trim()) return;
    const sub = { id: Date.now(), text: subText.trim(), done: false };
    setTasks(tasks.map(t=> t.id===task.id ? {...t, subtasks:[...t.subtasks, sub]} : t));
    setSubText('');
  }

  function toggleSub(i){
    setTasks(tasks.map(t=>{
      if(t.id!==task.id) return t;
      const subs = t.subtasks.map((s,idx)=> idx===i?{...s,done:!s.done}:s);
      return {...t, subtasks:subs};
    }));
  }

  function removeSub(i){
    setTasks(tasks.map(t=>{
      if(t.id!==task.id) return t;
      const subs = t.subtasks.filter((_,idx)=> idx!==i);
      return {...t, subtasks:subs};
    }));
  }

  return (
    <div className={`task ${task.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}>
      <div className="task-header">
        <input type="checkbox" checked={task.completed} onChange={()=>toggleComplete(task.id)} />
        <div className="title">{task.text}</div>
        <div className="meta">
          <div className={`priority-pill ${task.priority==='high'?'priority-high':task.priority==='medium'?'priority-medium':'priority-low'}`}>
            {task.priority.toUpperCase()}
          </div>
          {task.due && <div className="due">Due: {task.due}</div>}
          <button className="small-btn" onClick={()=>removeTask(task.id)}>Delete</button>
        </div>
      </div>

      <div className="subtasks">
        {task.subtasks.map((s,i)=>(
          <div className="subtask" key={s.id}>
            <input type="checkbox" checked={s.done} onChange={()=>toggleSub(i)} />
            <div style={{flex:1,opacity:s.done?0.6:1}}>{s.text}</div>
            <button className="small-btn" onClick={()=>removeSub(i)}>✕</button>
          </div>
        ))}

        <div style={{display:'flex',gap:8,marginTop:6}}>
          <input value={subText} onChange={e=>setSubText(e.target.value)} placeholder="Add subtask..." style={{flex:1,padding:8,borderRadius:8,border:'1px solid #e6e9ee'}} />
          <button className="btn-primary" onClick={addSub}>Add</button>
        </div>
      </div>
    </div>
  );
}
