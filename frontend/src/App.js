import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8000/api/tasks/';
axios.defaults.withCredentials = false;

const COLORS = {
  pending: { bg: '#fff3cd', text: '#856404', dot: '#f0ad4e' },
  in_progress: { bg: '#cce5ff', text: '#004085', dot: '#3395ff' },
  completed: { bg: '#d4edda', text: '#155724', dot: '#28a745' },
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = async (status) => {
    setLoading(true);
    try {
      const url = status && status !== 'all' ? `${API}?status=${status}` : API;
      const res = await axios.get(url);
      setTasks(res.data);
    } catch { setError('Failed to load tasks.'); }
    setLoading(false);
  };

  useEffect(() => { fetchTasks(filter); }, [filter]);

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError('Title is required!'); return; }
    setError('');
    try {
      if (editId) {
        await axios.put(`${API}${editId}/`, form);
        setEditId(null);
      } else {
        await axios.post(API, form);
      }
      setForm({ title: '', description: '', status: 'pending' });
      fetchTasks(filter);
    } catch { setError('Something went wrong.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await axios.delete(`${API}${id}/`);
    fetchTasks(filter);
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setForm({ title: task.title, description: task.description, status: task.status });
    window.scrollTo(0, 0);
  };

  const handleToggle = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    await axios.patch(`${API}${task.id}/`, { status: newStatus });
    fetchTasks(filter);
  };

  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>
      {/* Navbar */}
      <div style={{ background: '#1F4E79', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ color: 'white', fontSize: 22, margin: 0 }}>✅ Task Manager</h1>
        <span style={{ color: '#aad4f5', fontSize: 14 }}>Built with React + Django REST API</span>
      </div>

      <div style={{ maxWidth: 860, margin: '32px auto', padding: '0 20px' }}>

        {/* Form */}
        <div style={{ background: 'white', borderRadius: 10, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginBottom: 24 }}>
          <h2 style={{ color: '#1F4E79', marginBottom: 20, fontSize: 18 }}>{editId ? '✏️ Edit Task' : '➕ Add New Task'}</h2>
          {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '10px 16px', borderRadius: 6, marginBottom: 14, fontSize: 14 }}>{error}</div>}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Task title *" style={{ flex: 2, minWidth: 180, padding: '10px 14px', border: '1px solid #ccd6e0', borderRadius: 6, fontSize: 14 }} />
            <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Description (optional)" style={{ flex: 2, minWidth: 180, padding: '10px 14px', border: '1px solid #ccd6e0', borderRadius: 6, fontSize: 14 }} />
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
              style={{ flex: 1, minWidth: 140, padding: '10px 14px', border: '1px solid #ccd6e0', borderRadius: 6, fontSize: 14 }}>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <button onClick={handleSubmit}
              style={{ background: '#1F4E79', color: 'white', border: 'none', borderRadius: 6, padding: '10px 22px', fontWeight: 'bold', fontSize: 14, cursor: 'pointer' }}>
              {editId ? 'Update' : 'Add Task'}
            </button>
            {editId && <button onClick={() => { setEditId(null); setForm({ title: '', description: '', status: 'pending' }); }}
              style={{ background: '#aaa', color: 'white', border: 'none', borderRadius: 6, padding: '10px 16px', fontSize: 14, cursor: 'pointer' }}>Cancel</button>}
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          {['all', 'pending', 'in_progress', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 18px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: 13,
                background: filter === f ? '#1F4E79' : 'white', color: filter === f ? 'white' : '#555',
                boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
              {f === 'all' ? 'All' : f === 'in_progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
              <span style={{ marginLeft: 6, background: filter === f ? 'rgba(255,255,255,0.3)' : '#eee', borderRadius: 10, padding: '1px 7px', fontSize: 12 }}>
                {f === 'all' ? tasks.length : tasks.filter(t => t.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {/* Task List */}
        <div style={{ background: 'white', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#888' }}>Loading...</div>
          ) : tasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#888' }}>No tasks found. Add one above!</div>
          ) : (
            tasks.map((task, i) => (
              <div key={task.id} style={{ padding: '16px 20px', borderBottom: i < tasks.length - 1 ? '1px solid #eee' : 'none',
                display: 'flex', alignItems: 'center', gap: 14, background: task.status === 'completed' ? '#fafafa' : 'white' }}>
                {/* Checkbox */}
                <div onClick={() => handleToggle(task)} style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${COLORS[task.status].dot}`,
                  background: task.status === 'completed' ? COLORS.completed.dot : 'white', cursor: 'pointer', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {task.status === 'completed' && <span style={{ color: 'white', fontSize: 13 }}>✓</span>}
                </div>
                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', fontSize: 15, color: task.status === 'completed' ? '#aaa' : '#222',
                    textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>{task.title}</div>
                  {task.description && <div style={{ fontSize: 13, color: '#888', marginTop: 3 }}>{task.description}</div>}
                </div>
                {/* Status Badge */}
                <span style={{ background: COLORS[task.status].bg, color: COLORS[task.status].text,
                  padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                  {task.status === 'in_progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
                {/* Actions */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleEdit(task)}
                    style={{ background: '#2980b9', color: 'white', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(task.id)}
                    style={{ background: '#c0392b', color: 'white', border: 'none', borderRadius: 6, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
