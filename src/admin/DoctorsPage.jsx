import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, UserCheck, UserX } from 'lucide-react';
import { fetchAdminDoctors, createDoctor, updateDoctor, deleteDoctor } from './adminApi';

const emptyForm = { name: '', title: '', specialization: '', degree: '', experience: '', bio: '', avatar_initials: '' };

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => fetchAdminDoctors().then(setDoctors).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (doc) => { setEditing(doc); setForm({ ...doc }); setModalOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateDoctor(editing.id, form);
      else await createDoctor(form);
      setModalOpen(false);
      load();
    } catch (err) { alert(err.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this doctor?')) return;
    await deleteDoctor(id);
    load();
  };

  const handleToggle = async (doc) => {
    await updateDoctor(doc.id, { is_active: doc.is_active ? 0 : 1 });
    load();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Doctors</h2>
          <p className="text-slate-400 text-sm mt-1">Manage your clinic's dental team</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all cursor-pointer">
          <Plus className="w-4 h-4" /> Add Doctor
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc) => (
          <div key={doc.id} className={`bg-white/5 backdrop-blur border rounded-2xl p-5 transition-all ${doc.is_active ? 'border-white/5 hover:bg-white/[0.07]' : 'border-red-500/10 opacity-60'}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {doc.avatar_initials || 'DR'}
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleToggle(doc)} className={`p-1.5 rounded-lg transition cursor-pointer ${doc.is_active ? 'hover:bg-emerald-500/10 text-emerald-400' : 'hover:bg-amber-500/10 text-amber-400'}`} title={doc.is_active ? 'Deactivate' : 'Activate'}>
                  {doc.is_active ? <UserCheck className="w-4 h-4" /> : <UserX className="w-4 h-4" />}
                </button>
                <button onClick={() => openEdit(doc)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(doc.id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition cursor-pointer"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>{doc.name}</h3>
            <p className="text-cyan-400 text-sm font-medium">{doc.title}</p>
            <p className="text-slate-500 text-xs mt-1">{doc.degree}</p>
            <p className="text-slate-500 text-xs">{doc.experience}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <h3 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>{editing ? 'Edit Doctor' : 'Add Doctor'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {[
                { key: 'name', label: 'Full Name', required: true },
                { key: 'title', label: 'Title (e.g. Orthodontist)', required: true },
                { key: 'specialization', label: 'Specialization' },
                { key: 'degree', label: 'Degree' },
                { key: 'experience', label: 'Experience' },
                { key: 'avatar_initials', label: 'Avatar Initials (e.g. AK)' },
              ].map(({ key, label, required }) => (
                <div key={key}>
                  <label className="block text-sm text-slate-300 mb-1.5">{label}{required && ' *'}</label>
                  <input
                    value={form[key] || ''}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    required={required}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">Bio</label>
                <textarea
                  value={form.bio || ''}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 cursor-pointer">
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
