import React, { useState, useEffect } from 'react';
import api from '../api';
import { Users, Trash2 } from 'lucide-react';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone_number: '', relation: '' });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await api.get('/contacts/');
    setContacts(res.data);
  };

  const addContact = async (e) => {
    e.preventDefault();
    await api.post('/contacts/', newContact);
    setNewContact({ name: '', phone_number: '', relation: '' });
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await api.delete(`/contacts/${id}`);
    fetchContacts();
  };

  return (
    <>
      <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Users size={20} color="var(--primary)" /> Emergency Contacts
      </h3>
      <div className="card">
        <form onSubmit={addContact} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Name" required className="form-input" style={{ flex: 1, padding: '0.5rem' }} value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} />
          <input type="tel" placeholder="Phone" required className="form-input" style={{ flex: 1, padding: '0.5rem' }} value={newContact.phone_number} onChange={e => setNewContact({...newContact, phone_number: e.target.value})} />
          <button type="submit" className="btn-sm btn-primary" style={{ padding: '0.5rem 1rem' }}>Add</button>
        </form>

        {contacts.map(c => (
          <div key={c.id} className="flex-between" style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div>
              <div style={{ fontWeight: '500' }}>{c.name}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{c.phone_number}</div>
            </div>
            <button onClick={() => deleteContact(c.id)} className="btn-sm btn-danger flex-between">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {contacts.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>No emergency contacts added.</p>}
      </div>
    </>
  );
};

export default Contacts;
