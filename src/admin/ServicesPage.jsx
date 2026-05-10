import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { fetchAdminServices, createService, updateService, deleteService } from './adminApi';

const emptyForm = { title: '', description: '', icon_name: 'Stethoscope', color: 'primary', price: '', duration_mins: 30 };

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => fetchAdminServices().then(setServices).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (svc) => { setEditing(svc); setForm({ ...svc }); setModalOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateService(editing.id, form);
      else await createService(form);
      setModalOpen(false);
      load();
    } catch (err) { alert(err.message); }
    finally { setSaving(false); }
  };

  const handleToggle = async (svc) => {
    await updateService(svc.id, { is_active: svc.is_active ? 0 : 1 });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this service?')) return;
    await deleteService(id);
    load();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Services</h2>
          <p className="text-slate-400 text-sm mt-1">Manage dental services offered</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all cursor-pointer">
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      {/* Table */}
      <div className="bg-white/5 backdrop-blur border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-slate-400 uppercase tracking-wider border-b border-white/5">
                <th className="px-6 py-3">Service</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Duration</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {services.map((svc) => (
                <tr key={svc.id} className={`hover:bg-white/[0.03] transition-colors ${!svc.is_active ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-4">
                    <p className="text-white text-sm font-medium">{svc.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5 line-clamp-1">{svc.description}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{svc.price || '—'}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{svc.duration_mins} min</td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleToggle(svc)} className="cursor-pointer">
                      {svc.is_active
                        ? <ToggleRight className="w-6 h-6 text-emerald-400" />
                        : <ToggleLeft className="w-6 h-6 text-slate-500" />
                      }
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(svc)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(svc.id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <h3 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>{editing ? 'Edit Service' : 'Add Service'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {[
                { key: 'title', label: 'Service Name', required: true },
                { key: 'price', label: 'Price (e.g. ₹5,000)' },
                { key: 'duration_mins', label: 'Duration (minutes)', type: 'number' },
              ].map(({ key, label, required, type }) => (
                <div key={key}>
                  <label className="block text-sm text-slate-300 mb-1.5">{label}{required && ' *'}</label>
                  <input
                    type={type || 'text'}
                    value={form[key] || ''}
                    onChange={(e) => setForm({ ...form, [key]: type === 'number' ? Number(e.target.value) : e.target.value })}
                    required={required}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">Description</label>
                <textarea
                  value={form.description || ''}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white text-sm font-semibold disabled:opacity-50 cursor-pointer">
                  {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
