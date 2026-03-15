'use client';
import { useState, useEffect } from 'react';

function TodoSection() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('NORMAL');

  useEffect(() => { fetch('/api/todos').then(r => r.json()).then(setTodos); }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    const res = await fetch('/api/todos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, priority }) });
    const todo = await res.json();
    setTodos([todo, ...todos]);
    setTitle('');
  };

  const toggleTodo = async (id: string, status: string) => {
    const newStatus = status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    await fetch('/api/todos', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status: newStatus }) });
    setTodos(todos.map(t => t.id === id ? {...t, status: newStatus} : t));
  };

  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos?id=${id}`, { method: 'DELETE' });
    setTodos(todos.filter(t => t.id !== id));
  };

  const pending = todos.filter(t => t.status !== 'COMPLETED');
  const done = todos.filter(t => t.status === 'COMPLETED');

  return (
    <div style={{padding: '1rem', borderRadius: '12px', background: '#f0fdfa', height: '100%', overflow: 'auto'}}>
      <h2 style={{color: '#0f766e', marginBottom: '1rem'}}>📝 Meine Aufgaben</h2>
      <input placeholder="Was möchten Sie erledigen?" value={title} onChange={e => setTitle(e.target.value)} style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '2px solid #d1d5db', marginBottom: '0.5rem'}} />
      <div style={{display: 'flex', gap: '0.5rem', marginBottom: '0.5rem'}}>
        {['Niedrig','Normal','Wichtig','Dringend'].map((p, i) => (
          <button key={p} onClick={() => setPriority(['LOW','NORMAL','HIGH','URGENT'][i])} style={{padding: '0.25rem 0.5rem', borderRadius: '9999px', border: 'none', background: priority === ['LOW','NORMAL','HIGH','URGENT'][i] ? '#14b8a6' : '#e5e7eb', cursor: 'pointer'}}>{p}</button>
        ))}
      </div>
      <button onClick={addTodo} style={{width: '100%', padding: '0.75rem', background: '#14b8a6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer'}}>✓ Hinzufügen</button>
      <div style={{marginTop: '1rem'}}>
        {pending.map(t => (
          <div key={t.id} style={{display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: '#fff', borderRadius: '8px', marginBottom: '0.25rem'}}>
            <input type="checkbox" onChange={() => toggleTodo(t.id, t.status)} />
            <span style={{flex: 1}}>{t.title}</span>
            <button onClick={() => deleteTodo(t.id)} style={{background: 'none', border: 'none', cursor: 'pointer'}}>🗑️</button>
          </div>
        ))}
      </div>
      {done.length > 0 && <div style={{marginTop: '0.5rem', fontSize: '0.8rem', color: '#666'}}>✓ Erledigt: {done.length}</div>}
    </div>
  );
}

function ShoppingSection() {
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    fetch('/api/shopping').then(r => r.json()).then(data => {
      if (data[0]?.items) setItems(data[0].items);
    });
  }, []);

  const addItem = async () => {
    if (!name.trim()) return;
    const lists = await fetch('/api/shopping').then(r => r.json());
    const listId = lists[0]?.id;
    if (!listId) return;
    const res = await fetch('/api/shopping', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'item', listId, name, url: url || null }) });
    const item = await res.json();
    setItems([...items, item]);
    setName('');
    setUrl('');
  };

  const toggleItem = async (id: string, purchased: boolean) => {
    await fetch('/api/shopping', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'item', id, isPurchased: !purchased }) });
    setItems(items.map(i => i.id === id ? {...i, isPurchased: !purchased} : i));
  };

  const unpurchased = items.filter(i => !i.isPurchased);
  const purchased = items.filter(i => i.isPurchased);

  return (
    <div style={{padding: '1rem', borderRadius: '12px', background: '#faf5ff', height: '100%', overflow: 'auto'}}>
      <h2 style={{color: '#7c3aed', marginBottom: '1rem'}}>🛒 Einkaufsliste</h2>
      <input placeholder="Artikelname" value={name} onChange={e => setName(e.target.value)} style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '2px solid #d1d5db', marginBottom: '0.5rem'}} />
      <input placeholder="Link (optional)" value={url} onChange={e => setUrl(e.target.value)} style={{width: '100%', padding: '0.5rem', borderRadius: '8px', border: '2px solid #d1d5db', marginBottom: '0.5rem', fontSize: '0.9rem'}} />
      <button onClick={addItem} style={{width: '100%', padding: '0.75rem', background: '#7c3aed', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer'}}>✓ Zur Liste</button>
      <div style={{marginTop: '1rem'}}>
        {unpurchased.map(i => (
          <div key={i.id} style={{display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: '#fff', borderRadius: '8px', marginBottom: '0.25rem'}}>
            <input type="checkbox" onChange={() => toggleItem(i.id, i.isPurchased)} />
            <span style={{flex: 1}}>{i.name}</span>
            {i.url && <a href={i.url} target="_blank" style={{color: '#7c3aed', fontSize: '0.8rem'}}>Link</a>}
          </div>
        ))}
      </div>
      {purchased.length > 0 && <div style={{marginTop: '0.5rem', fontSize: '0.8rem', color: '#666'}}>✓ Gekauft: {purchased.length}</div>}
    </div>
  );
}

function CalendarSection() {
  const [notes, setNotes] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => { fetch('/api/calendar').then(r => r.json()).then(setNotes); }, []);

  const days = [];
  const today = new Date();
  const start = new Date(today);
  start.setDate(1);
  start.setDate(start.getDate() - start.getDay() + 1);
  for (let i = 0; i < 35; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    days.push(d);
  }

  const getNotes = (date: Date) => notes.filter(n => new Date(n.date).toDateString() === date.toDateString());
  const isToday = (d: Date) => d.toDateString() === today.toDateString();
  const dayNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  return (
    <div style={{padding: '1rem', borderRadius: '12px', background: '#fffbeb', height: '100%', overflow: 'auto'}}>
      <h2 style={{color: '#d97706', marginBottom: '0.5rem'}}>📅 Kalender</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', fontSize: '0.75rem'}}>
        {dayNames.map(d => <div key={d} style={{textAlign: 'center', fontWeight: 'bold', padding: '2px'}}>{d}</div>)}
        {days.map((d, i) => (
          <div key={i} style={{padding: '4px', minHeight: '30px', background: isToday(d) ? '#fcd34d' : '#fff', borderRadius: '4px', border: isToday(d) ? '2px solid #f59e0b' : '1px solid #e5e7eb'}}>
            <div style={{fontWeight: isToday(d) ? 'bold' : 'normal'}}>{d.getDate()}</div>
            {getNotes(d).length > 0 && <span style={{fontSize: '0.6rem'}}>📝</span>}
          </div>
        ))}
      </div>
      <div style={{marginTop: '0.5rem', fontSize: '0.85rem'}}>
        <strong>{selectedDate.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</strong>
        {getNotes(selectedDate).map(n => <div key={n.id}>• {n.title}</div>)}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main style={{minHeight: '100vh', background: '#f8fafc', padding: '1rem'}}>
      <h1 style={{background: 'linear-gradient(to right, #14b8a6, #8b5cf6, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem'}}>📋 Listing-by-Nova</h1>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', height: 'calc(100vh - 80px)'}}>
        <TodoSection />
        <ShoppingSection />
        <CalendarSection />
      </div>
    </main>
  );
}
