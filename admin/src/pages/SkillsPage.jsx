import { useState, useEffect } from 'react';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../services/api';
import { HiPlus, HiPencil, HiTrash, HiX, HiSave } from 'react-icons/hi';

const emptySkill = { category: 'Languages', name: '', icon: '', proficiency: 50, sort_order: 0 };

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [editing, setEditing] = useState(null); // null | 'new' | skill object
  const [form, setForm] = useState(emptySkill);
  const [msg, setMsg] = useState('');

  const load = () => getSkills().then(res => setSkills(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    try {
      if (editing === 'new') await createSkill(form);
      else await updateSkill(editing.id, form);
      setEditing(null);
      setForm(emptySkill);
      load();
      setMsg('Saved!');
      setTimeout(() => setMsg(''), 2000);
    } catch (err) { setMsg('Error: ' + (err.response?.data?.message || 'Failed')); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this skill?')) return;
    await deleteSkill(id);
    load();
  };

  const startEdit = (skill) => { setEditing(skill); setForm({ ...skill }); };
  const startNew = () => { setEditing('new'); setForm(emptySkill); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Skills</h1>
        <button onClick={startNew} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2"><HiPlus /> Add Skill</button>
      </div>

      {editing !== null && (
        <div className="glass-card p-5 mb-6 space-y-3">
          <div className="flex items-center justify-between"><h3 className="font-bold">{editing === 'new' ? 'New Skill' : 'Edit Skill'}</h3><button onClick={() => setEditing(null)}><HiX /></button></div>
          <div className="grid md:grid-cols-3 gap-3">
            <div><label>Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Languages</option><option>ML/DS</option><option>NLP/GenAI</option><option>Libraries</option><option>Tools</option></select></div>
            <div><label>Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><label>Icon</label><input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} placeholder="e.g. python" /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div><label>Proficiency (0-100)</label><input type="number" min="0" max="100" value={form.proficiency} onChange={e => setForm({ ...form, proficiency: parseInt(e.target.value) || 0 })} /></div>
            <div><label>Sort Order</label><input type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
          </div>
          <button onClick={handleSave} className="px-4 py-2 gradient-bg text-white rounded-lg text-sm flex items-center gap-2"><HiSave /> Save</button>
          {msg && <span className="text-sm text-green-400 ml-3">{msg}</span>}
        </div>
      )}

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-[var(--color-border)]">
            <th className="text-left p-3 text-[var(--color-text-muted)] font-medium">Name</th>
            <th className="text-left p-3 text-[var(--color-text-muted)] font-medium">Category</th>
            <th className="text-left p-3 text-[var(--color-text-muted)] font-medium">Proficiency</th>
            <th className="text-right p-3 text-[var(--color-text-muted)] font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {skills.map(skill => (
              <tr key={skill.id} className="border-b border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] transition-colors">
                <td className="p-3 font-medium">{skill.name}</td>
                <td className="p-3 text-[var(--color-text-secondary)]">{skill.category}</td>
                <td className="p-3"><div className="flex items-center gap-2"><div className="w-20 h-1.5 bg-[var(--color-bg-tertiary)] rounded-full"><div className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]" style={{ width: `${skill.proficiency}%` }} /></div><span className="text-xs text-[var(--color-text-muted)]">{skill.proficiency}%</span></div></td>
                <td className="p-3 text-right"><button onClick={() => startEdit(skill)} className="p-1.5 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-primary)]"><HiPencil /></button><button onClick={() => handleDelete(skill.id)} className="p-1.5 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400 ml-1"><HiTrash /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {skills.length === 0 && <p className="p-6 text-center text-[var(--color-text-muted)]">No skills yet. Add your first skill!</p>}
      </div>
    </div>
  );
}
