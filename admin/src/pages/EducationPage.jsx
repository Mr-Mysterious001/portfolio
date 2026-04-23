import { useState, useEffect } from 'react';
import { getEducation, createEducation, updateEducation, deleteEducation } from '../services/api';
import { HiPlus, HiPencil, HiTrash, HiX, HiSave } from 'react-icons/hi';

const empty = { institution: '', degree: '', field: '', grade: '', start_year: '', end_year: '', sort_order: 0 };

export default function EducationPage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = () => getEducation().then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing === 'new') await createEducation(form);
      else await updateEducation(editing.id, form);
      setEditing(null); setForm(empty); load();
    } catch (err) { alert('Error'); }
  };

  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteEducation(id); load(); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Education</h1>
        <button onClick={() => { setEditing('new'); setForm(empty); }} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2"><HiPlus /> Add</button>
      </div>

      {editing !== null && (
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex justify-between"><h3 className="font-bold">{editing === 'new' ? 'New Entry' : 'Edit Entry'}</h3><button onClick={() => setEditing(null)}><HiX /></button></div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Institution</label><input value={form.institution} onChange={e => setForm({ ...form, institution: e.target.value })} /></div>
            <div><label>Degree</label><input value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })} /></div>
            <div><label>Field</label><input value={form.field} onChange={e => setForm({ ...form, field: e.target.value })} /></div>
            <div><label>Grade</label><input value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} /></div>
            <div><label>Start Year</label><input value={form.start_year} onChange={e => setForm({ ...form, start_year: e.target.value })} /></div>
            <div><label>End Year</label><input value={form.end_year} onChange={e => setForm({ ...form, end_year: e.target.value })} /></div>
          </div>
          <button onClick={handleSave} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm flex items-center gap-2"><HiSave /> Save</button>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="glass-card p-5 flex items-center justify-between">
            <div>
              <h3 className="font-bold">{item.institution}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{item.degree} — {item.field} | {item.grade}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{item.start_year} — {item.end_year}</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => { setEditing(item); setForm({ ...item }); }} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-primary)]"><HiPencil /></button>
              <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400"><HiTrash /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">No education entries.</p>}
      </div>
    </div>
  );
}
