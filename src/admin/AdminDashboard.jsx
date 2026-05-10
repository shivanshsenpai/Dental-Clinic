import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Users, Clock, Stethoscope, MessageSquare, AlertCircle } from 'lucide-react';
import { fetchDashboard, fetchSheetBookings } from './adminApi';
import StatusSelect from '../components/ui/StatusSelect';

const statCards = [
  { key: 'totalAppointments', label: 'Total Bookings', icon: CalendarCheck, color: 'from-cyan-500 to-blue-600', shadow: 'shadow-cyan-500/20', path: '/admin/current-bookings' },
  { key: 'todayAppointments', label: "Today's Appointments", icon: Clock, color: 'from-violet-500 to-purple-600', shadow: 'shadow-violet-500/20', path: '/admin/current-bookings' },
  { key: 'pendingAppointments', label: 'Pending Bookings', icon: AlertCircle, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20', path: '/admin/current-bookings' },
  { key: 'activeDoctors', label: 'Active Doctors', icon: Users, color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/20', path: '/admin/doctors' },
  { key: 'activeServices', label: 'Services', icon: Stethoscope, color: 'from-pink-500 to-rose-600', shadow: 'shadow-pink-500/20', path: '/admin/services' },
  { key: 'unreadMessages', label: 'Unread Messages', icon: MessageSquare, color: 'from-sky-500 to-indigo-600', shadow: 'shadow-sky-500/20', path: '/admin/messages' },
];

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMock, setIsMock] = useState(false);

  useEffect(() => {
    Promise.all([fetchDashboard(), fetchSheetBookings('SmileCare Leads')])
      .then(([dbData, sheetRes]) => {
        const sheetData = sheetRes.data || [];
        
        // Calculate dynamic stats from Google Sheets active leads
        const totalAppointments = sheetData.length;
        
        // Count today's appointments (checking for 'today' or the actual date string)
        const todayString = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
        const todayAppointments = sheetData.filter(row => {
          const d = String(row['Date'] || '').toLowerCase();
          return d === 'today' || d === todayString.toLowerCase();
        }).length;

        const pendingAppointments = sheetData.filter(row => {
          const s = String(row['Status'] || '').toLowerCase();
          return s === 'pending' || s === 'follow up';
        }).length;

        // Take top 5 for recent appointments from Google Sheets
        const recentAppointments = sheetData.slice(0, 5);

        setData({
          ...dbData,
          stats: {
            ...dbData.stats,
            totalAppointments,
            todayAppointments,
            pendingAppointments
          },
          recentAppointments
        });
        setIsMock(sheetRes.mock || false);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Dashboard Overview</h2>
        <p className="text-slate-400 text-sm mt-1">Live overview of your clinic operations</p>
      </div>

      {isMock && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-amber-400 text-sm font-medium">Setup Required</h4>
            <p className="text-amber-400/80 text-xs mt-1">
              Currently showing mock data for bookings. Add your Web App URL to see real Google Sheets data.
            </p>
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map(({ key, label, icon: Icon, color, shadow, path }) => (
          <Link key={key} to={path} className="block">
            <div className="bg-white/5 backdrop-blur border border-white/5 rounded-2xl p-5 hover:bg-white/[0.07] transition-all group h-full">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg ${shadow} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {data?.stats?.[key] ?? 0}
              </p>
              <p className="text-slate-400 text-xs mt-1 group-hover:text-cyan-400 transition-colors">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Appointments */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>Recent Active Bookings</h3>
          <span className="text-xs text-slate-400">From Google Sheets</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-slate-400 uppercase tracking-wider border-b border-white/5 bg-white/[0.02]">
                <th className="px-6 py-3 font-medium">Booking ID</th>
                <th className="px-6 py-3 font-medium">Patient</th>
                <th className="px-6 py-3 font-medium">Service</th>
                <th className="px-6 py-3 font-medium">Date & Time</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(data?.recentAppointments || []).length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500 text-sm">No active bookings found</td></tr>
              ) : (
                data.recentAppointments.map((apt, idx) => (
                  <tr key={apt['Booking ID'] || idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-cyan-400/80">{apt['Booking ID'] || '-'}</td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{apt['Name'] || '-'}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{apt['Service'] || '-'}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-white">{apt['Date'] || '-'}</p>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        {apt['Time'] || '-'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <StatusSelect
                        value={apt['Status']}
                        isMock={isMock}
                        disabled={true} 
                        onChange={() => {}} 
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
