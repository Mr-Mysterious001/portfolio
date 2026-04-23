import { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../services/api';
import { HiSave } from 'react-icons/hi';

export default function ProfilePage() {
  const [form, setForm] = useState({ name: '', title: '', subtitle: '', bio: '', summary: '', location: '', email: '', phone: '', linkedin: '', github: '', resume_url: '', avatar_url: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getProfile().then(res => setForm(res.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      setMsg('Profile updated!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Error: ' + (err.response?.data?.message || 'Failed'));
    }
    setSaving(false);
  };

  const fields = [
    ['name', 'Name'], ['title', 'Title'], ['subtitle', 'Subtitle'],
    ['email', 'Email'], ['phone', 'Phone'], ['location', 'Location'],
    ['linkedin', 'LinkedIn URL'], ['github', 'GitHub URL'],
    ['resume_url', 'Resume URL'], ['avatar_url', 'Avatar URL'],
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4 max-w-3xl">
        <div className="grid md:grid-cols-2 gap-4">
          {fields.map(([key, label]) => (
            <div key={key}>
              <label>{label}</label>
              <input value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
        </div>
        <div>
          <label>Career Objective (Bio)</label>
          <textarea rows={4} value={form.bio || ''} onChange={e => setForm({ ...form, bio: e.target.value })} />
        </div>
        <div>
          <label>Professional Summary</label>
          <textarea rows={3} value={form.summary || ''} onChange={e => setForm({ ...form, summary: e.target.value })} />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" disabled={saving} className="px-5 py-2.5 gradient-bg text-white rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50">
            <HiSave />{saving ? 'Saving...' : 'Save Profile'}
          </button>
          {msg && <span className={`text-sm ${msg.startsWith('Error') ? 'text-red-400' : 'text-green-400'}`}>{msg}</span>}
        </div>
      </form>
    </div>
  );
}
