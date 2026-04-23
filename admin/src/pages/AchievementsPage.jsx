import { useState, useEffect } from 'react';
import { getAchievements, createAchievement, updateAchievement, deleteAchievement } from '../services/api';
import { HiPlus, HiPencil, HiTrash, HiX, HiSave } from 'react-icons/hi';

const empty = { title: '', description: '', type: 'certification', issuer: '', date: '', link: '', sort_order: 0 };

export default function AchievementsPage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = () => getAchievements().then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing === 'new') await createAchievement(form);
      else await updateAchievement(editing.id, form);
      setEditing(null); setForm(empty); load();
    } catch (err) { alert('Error'); }
  };

  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteAchievement(id); load(); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Achievements</h1>
        <button onClick={() => { setEditing('new'); setForm(empty); }} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2"><HiPlus /> Add</button>
      </div>

      {editing !== null && (
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex justify-between"><h3 className="font-bold">{editing === 'new' ? 'New' : 'Edit'}</h3><button onClick={() => setEditing(null)}><HiX /></button></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
            <div><label>Type</label><select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="award">Award</option><option value="certification">Certification</option><option value="hackathon">Hackathon</option></select></div>
            <div><label>Issuer</label><input value={form.issuer} onChange={e => setForm({ ...form, issuer: e.target.value })} /></div>
            <div><label>Date</label><input value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
          </div>
          <div><label>Description</label><textarea rows={2} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <div><label>Link (optional)</label><input value={form.link || ''} onChange={e => setForm({ ...form, link: e.target.value })} /></div>
          <button onClick={handleSave} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm flex items-center gap-2"><HiSave /> Save</button>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="glass-card p-5 flex items-center justify-between">
            <div><h3 className="font-bold">{item.title}</h3><p className="text-sm text-[var(--color-text-secondary)]">{item.issuer} • {item.date}</p><span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)]">{item.type}</span></div>
            <div className="flex gap-1"><button onClick={() => { setEditing(item); setForm({ ...item }); }} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-primary)]"><HiPencil /></button><button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400"><HiTrash /></button></div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">No achievements yet.</p>}
      </div>
    </div>
  );
}
