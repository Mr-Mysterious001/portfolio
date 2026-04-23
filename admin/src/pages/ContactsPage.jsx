import { useState, useEffect } from 'react';
import { getContacts, deleteContact, markContactRead } from '../services/api';
import { HiTrash, HiMail, HiMailOpen } from 'react-icons/hi';

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const load = () => getContacts().then(r => setContacts(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => { if (confirm('Delete?')) { await deleteContact(id); load(); } };
  const handleRead = async (id) => { await markContactRead(id); load(); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Messages</h1>
      <div className="space-y-3">
        {contacts.map(c => (
          <div key={c.id} className={`glass-card p-5 ${!c.is_read ? 'border-l-2 border-l-[var(--color-accent-primary)]' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-sm">{c.name}</h3>
                  {!c.is_read && <span className="px-1.5 py-0.5 text-[10px] bg-[var(--color-accent-primary)] text-white rounded">NEW</span>}
                </div>
                <p className="text-xs text-[var(--color-accent-secondary)] mb-2">{c.email}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{c.message}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-2">{new Date(c.created_at).toLocaleString()}</p>
              </div>
              <div className="flex gap-1 flex-shrink-0 ml-4">
                {!c.is_read && <button onClick={() => handleRead(c.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-secondary)]" title="Mark read"><HiMailOpen /></button>}
                <button onClick={() => handleDelete(c.id)} className="p-2 hover:bg-[var(--color-bg-tertiary)] rounded text-red-400"><HiTrash /></button>
              </div>
            </div>
          </div>
        ))}
        {contacts.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">No messages yet.</p>}
      </div>
    </div>
  );
}
