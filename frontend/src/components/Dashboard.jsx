import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Contacts from './Contacts';
import { LogOut, AlertTriangle, Activity } from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
    fetchHistory();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      navigate('/login');
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.get('/sos/history');
      setHistory(res.data);
    } catch (err) {}
  };

  const triggerSOS = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            await api.post('/sos/', {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            });
            alert('SOS Alert Triggered Successfully!');
            fetchHistory();
          } catch (err) {
            alert('Failed to send SOS');
          } finally {
            setLoading(false);
          }
        },
        () => {
          alert('Location access denied. Cannot send SOS.');
          setLoading(false);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h2>SafeGuard</h2>
          <p style={{ color: 'var(--text-muted)' }}>Welcome, {user?.full_name}</p>
        </div>
        <button onClick={logout} className="btn-sm btn-outline flex-between" style={{ gap: '0.5rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      <button className="sos-button" onClick={triggerSOS} disabled={loading}>
        {loading ? 'SENDING...' : 'SOS'}
      </button>

      <div className="grid">
        <div>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="var(--primary)" /> Alert History
          </h3>
          {history.map(item => (
            <div key={item.id} className="card">
              <div className="flex-between">
                <div>
                  <div style={{ color: 'var(--danger)', fontWeight: 'bold' }}>{item.status}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    {new Date(item.created_at).toLocaleString()}
                  </div>
                </div>
                <a href={`https://maps.google.com/?q=${item.latitude},${item.longitude}`} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>
                  View Map
                </a>
              </div>
            </div>
          ))}
          {history.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No alerts triggered yet.</p>}
        </div>

        <div>
           <Contacts />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
