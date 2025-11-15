import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TodoItem from './components/TodoItem';

const STORAGE = 'ultimate_todo_v2';
const THEME = 'ultimate_todo_theme';

export default function App(){
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [due, setDue] = useState('');
  const [filter,setFilter] = useState('all');
  const [search,setSearch] = useState('');
  const [dark, setDark] = useState(false);

  useEffect(()=> {
    const raw = localStorage.getItem(STORAGE);
    if(raw) setTasks(JSON.parse(raw));
    const t = localStorage.getItem(THEME);
    if(t==='dark') setDark(true);
  },[]);

  useEffect(()=> {
    localStorage.setItem(STORAGE, JSON.stringify(tasks));
  },[tasks]);

  useEffect(()=> {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem(THEME, dark ? 'dark' : 'light');
  },[dark]);

  function addTask(){
    if(!text.trim()) return;
    const t = { id:Date.now(), text:text.trim(), priority, due: due||'', completed:false, subtasks:[] };
    setTasks([t, ...tasks]);
    setText(''); setDue(''); setPriority('medium');
  }

  function removeTask(id){ setTasks(tasks.filter(t=>t.id!==id)); }
  function toggleComplete(id){ setTasks(tasks.map(t=> t.id===id?{...t,completed:!t.completed}:t)); }
  function updateTask(id, patch){ setTasks(tasks.map(t=> t.id===id?{...t,...patch}:t)); }

  function onDragEnd(result){
    if(!result.destination) return;
    const items = Array.from(tasks);
    const [reordered] = items.splice(result.source.index,1);
    items.splice(result.destination.index,0,reordered);
    setTasks(items);
  }

  const visible = tasks
    .filter(t=> t.text.toLowerCase().includes(search.toLowerCase()))
    .filter(t=> filter==='all' ? true : (filter==='completed'?t.completed:!t.completed))
    .sort((a,b)=> ({high:1,medium:2,low:3}[a.priority] - ({high:1,medium:2,low:3}[b.priority])));

  return (
    <div className="app-container">
      <div className="card">
        <header>
          <h1>Ultimate To-Do</h1>
          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <button className="btn-muted" onClick={()=>setDark(d=>!d)}>{dark?'Light':'Dark'}</button>
            <div style={{color:'#6b7280',fontSize:14}}>{visible.length} tasks</div>
          </div>
        </header>

        <div className="controls">
          <div className="input-group">
            <input type="text" value={text} onChange={e=>setText(e.target.value)} placeholder="Add a new task" />
            <select value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <input type="date" value={due} onChange={e=>setDue(e.target.value)} />
            <button className="btn-primary" onClick={addTask}>Add</button>
          </div>
        </div>

        <div className="search">
          <input type="text" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:'100%',padding:10,borderRadius:10,border:'1px solid #e6e9ee'}}/>
        </div>

        <div className="filters">
          <button className="btn-muted" onClick={()=>setFilter('all')}>All</button>
          <button className="btn-muted" onClick={()=>setFilter('pending')}>Pending</button>
          <button className="btn-muted" onClick={()=>setFilter('completed')}>Completed</button>
        </div>

        <div className="list">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="todo">
              {(provided)=>(
                <div {...provided.droppableProps} ref={provided.innerRef}>
                  {visible.map((t,i)=>(
                    <Draggable key={t.id} draggableId={String(t.id)} index={i}>
                      {(prov)=>(
                        <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps}>
                          <TodoItem
                            task={t}
                            removeTask={removeTask}
                            toggleComplete={toggleComplete}
                            updateTask={updateTask}
                            setTasks={setTasks}
                            tasks={tasks}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </div>
    </div>
  );
}
