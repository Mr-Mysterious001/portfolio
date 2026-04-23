import { useState, useEffect } from 'react';
import { getExperience, createExperience, updateExperience, deleteExperience } from '../services/api';
import { HiPlus, HiPencil, HiTrash, HiX, HiSave } from 'react-icons/hi';

const empty = { title: '', organization: '', description: '', highlights: [], start_date: '', end_date: '', sort_order: 0 };

export default function ExperiencePage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [hlInput, setHlInput] = useState('');

  const load = () => getExperience().then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing === 'new') await createExperience(form);
      else await updateExperience(editing.id, form);
      setEditing(null); setForm(empty); load();
    } catch (err) { alert('Error'); }
  };

  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteExperience(id); load(); } };
  const addHl = () => { if (hlInput.trim()) { setForm({ ...form, highlights: [...(form.highlights || []), hlInput.trim()] }); setHlInput(''); } };
  const removeHl = (i) => setForm({ ...form, highlights: form.highlights.filter((_, idx) => idx !== i) });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Experience</h1>
        <button onClick={() => { setEditing('new'); setForm(empty); }} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2"><HiPlus /> Add</button>
      </div>

      {editing !== null && (
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex justify-between"><h3 className="font-bold">{editing === 'new' ? 'New' : 'Edit'}</h3><button onClick={() => setEditing(null)}><HiX /></button></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
            <div><label>Organization</label><input value={form.organization} onChange={e => setForm({ ...form, organization: e.target.value })} /></div>
            <div><label>Start Date</label><input value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} /></div>
            <div><label>End Date</label><input value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} /></div>
          </div>
          <div><label>Description</label><textarea rows={2} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <div>
            <label>Highlights</label>
            <div className="space-y-1 mb-2">{(form.highlights || []).map((h, i) => <div key={i} className="flex items-center gap-2 text-sm">▸ {h}<button onClick={() => removeHl(i)} className="text-red-400 text-xs ml-auto">×</button></div>)}</div>
            <div className="flex gap-2"><input value={hlInput} onChange={e => setHlInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addHl())} placeholder="Add highlight..." className="flex-1" /><button onClick={addHl} className="px-3 py-1 text-sm bg-[var(--color-bg-tertiary)] rounded">Add</button></div>
          </div>
          <button onClick={handleSave} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm flex items-center gap-2"><HiSave /> Save</button>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="glass-card p-5 flex items-start justify-between">
            <div><h3 className="font-bold">{item.title}</h3><p className="text-sm text-[var(--color-accent-secondary)]">{item.organization}</p><p className="text-xs text-[var(--color-text-muted)]">{item.start_date} — {item.end_date}</p></div>
            <div className="flex gap-1"><button onClick={() => { setEditing(item); setForm({ ...item }); }} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-primary)]"><HiPencil /></button><button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400"><HiTrash /></button></div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">No experience entries.</p>}
      </div>
    </div>
  );
}
