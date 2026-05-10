import { useState, useEffect } from 'react';
import { Mail, MailOpen, Clock } from 'lucide-react';
import { fetchAdminContacts, toggleContactRead } from './adminApi';

export default function MessagesPage() {
  const [data, setData] = useState({ messages: [] });
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const load = () => fetchAdminContacts().then(setData).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleToggle = async (id) => {
    await toggleContactRead(id);
    load();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Messages</h2>
        <p className="text-slate-400 text-sm mt-1">Contact form submissions from patients</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Message List */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur border border-white/5 rounded-2xl overflow-hidden">
          <div className="divide-y divide-white/5 max-h-[600px] overflow-y-auto">
            {data.messages.length === 0 ? (
              <div className="px-6 py-12 text-center text-slate-500 text-sm">No messages yet</div>
            ) : data.messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => setSelected(msg)}
                className={`w-full text-left px-5 py-4 hover:bg-white/5 transition cursor-pointer ${selected?.id === msg.id ? 'bg-white/5 border-l-2 border-cyan-500' : ''} ${!msg.is_read ? '' : 'opacity-60'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {msg.is_read ? <MailOpen className="w-3.5 h-3.5 text-slate-500" /> : <Mail className="w-3.5 h-3.5 text-cyan-400" />}
                  <span className="text-sm text-white font-medium truncate">{msg.name}</span>
                </div>
                <p className="text-xs text-slate-400 truncate">{msg.subject || msg.message}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <Clock className="w-3 h-3 text-slate-600" />
                  <span className="text-[10px] text-slate-600">{new Date(msg.created_at).toLocaleString()}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3 bg-white/5 backdrop-blur border border-white/5 rounded-2xl p-6">
          {selected ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>{selected.name}</h3>
                  <p className="text-sm text-cyan-400">{selected.email}</p>
                  {selected.phone && <p className="text-sm text-slate-400">{selected.phone}</p>}
                </div>
                <button
                  onClick={() => handleToggle(selected.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-slate-300 hover:bg-white/5 transition cursor-pointer"
                >
                  {selected.is_read ? 'Mark Unread' : 'Mark Read'}
                </button>
              </div>
              {selected.subject && <p className="text-sm text-slate-300 font-medium">{selected.subject}</p>}
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <p className="text-xs text-slate-500">Received: {new Date(selected.created_at).toLocaleString()}</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-500 text-sm">
              Select a message to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
