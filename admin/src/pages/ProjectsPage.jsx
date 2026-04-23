import { useState, useEffect } from 'react';
import { getProjects, createProject, updateProject, deleteProject } from '../services/api';
import { HiPlus, HiPencil, HiTrash, HiX, HiSave } from 'react-icons/hi';

const empty = { title: '', description: '', tech_stack: [], features: [], metrics: '', github_url: '', live_url: '', image_url: '', status: 'completed', sort_order: 0 };

export default function ProjectsPage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [techInput, setTechInput] = useState('');
  const [featInput, setFeatInput] = useState('');

  const load = () => getProjects().then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing === 'new') await createProject(form);
      else await updateProject(editing.id, form);
      setEditing(null); setForm(empty); load();
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteProject(id); load(); } };
  const startEdit = (p) => { setEditing(p); setForm({ ...p }); };

  const addTech = () => { if (techInput.trim()) { setForm({ ...form, tech_stack: [...(form.tech_stack || []), techInput.trim()] }); setTechInput(''); } };
  const removeTech = (i) => { setForm({ ...form, tech_stack: form.tech_stack.filter((_, idx) => idx !== i) }); };
  const addFeat = () => { if (featInput.trim()) { setForm({ ...form, features: [...(form.features || []), featInput.trim()] }); setFeatInput(''); } };
  const removeFeat = (i) => { setForm({ ...form, features: form.features.filter((_, idx) => idx !== i) }); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <button onClick={() => { setEditing('new'); setForm(empty); }} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2"><HiPlus /> Add</button>
      </div>

      {editing !== null && (
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex justify-between"><h3 className="font-bold">{editing === 'new' ? 'New Project' : 'Edit Project'}</h3><button onClick={() => setEditing(null)}><HiX /></button></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
            <div><label>Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="completed">Completed</option><option value="ongoing">Ongoing</option></select></div>
          </div>
          <div><label>Description</label><textarea rows={3} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>GitHub URL</label><input value={form.github_url || ''} onChange={e => setForm({ ...form, github_url: e.target.value })} /></div>
            <div><label>Live URL</label><input value={form.live_url || ''} onChange={e => setForm({ ...form, live_url: e.target.value })} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Metrics</label><input value={form.metrics || ''} onChange={e => setForm({ ...form, metrics: e.target.value })} /></div>
            <div><label>Sort Order</label><input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
          </div>
          {/* Tech stack tags */}
          <div>
            <label>Tech Stack</label>
            <div className="flex gap-2 mb-2 flex-wrap">{(form.tech_stack || []).map((t, i) => <span key={i} className="px-2 py-1 text-xs bg-[var(--color-bg-tertiary)] rounded flex items-center gap-1">{t}<button onClick={() => removeTech(i)} className="text-red-400 text-xs">×</button></span>)}</div>
            <div className="flex gap-2"><input value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech())} placeholder="Add tech..." className="flex-1" /><button onClick={addTech} className="px-3 py-1 text-sm bg-[var(--color-bg-tertiary)] rounded">Add</button></div>
          </div>
          {/* Features tags */}
          <div>
            <label>Features</label>
            <div className="space-y-1 mb-2">{(form.features || []).map((f, i) => <div key={i} className="flex items-center gap-2 text-sm"><span className="text-[var(--color-accent-primary)]">▸</span>{f}<button onClick={() => removeFeat(i)} className="text-red-400 text-xs ml-auto">×</button></div>)}</div>
            <div className="flex gap-2"><input value={featInput} onChange={e => setFeatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFeat())} placeholder="Add feature..." className="flex-1" /><button onClick={addFeat} className="px-3 py-1 text-sm bg-[var(--color-bg-tertiary)] rounded">Add</button></div>
          </div>
          <button onClick={handleSave} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm flex items-center gap-2"><HiSave /> Save</button>
        </div>
      )}

      <div className="grid gap-4">
        {items.map(p => (
          <div key={p.id} className="glass-card p-5 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{p.title}</h3>
                <span className={`px-2 py-0.5 text-xs rounded-full ${p.status === 'ongoing' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>{p.status}</span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-2 line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap gap-1">{(p.tech_stack || []).map(t => <span key={t} className="px-2 py-0.5 text-xs bg-[var(--color-bg-tertiary)] rounded">{t}</span>)}</div>
            </div>
            <div className="flex gap-1 flex-shrink-0 ml-4">
              <button onClick={() => startEdit(p)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-primary)]"><HiPencil /></button>
              <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400"><HiTrash /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">No projects yet.</p>}
      </div>
    </div>
  );
}
