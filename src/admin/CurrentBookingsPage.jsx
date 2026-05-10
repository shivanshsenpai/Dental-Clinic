import { useState, useEffect, useRef } from 'react';
import { fetchSheetBookings, updateSheetBookingStatus } from './adminApi';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, History, CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

import StatusSelect from '../components/ui/StatusSelect';

export default function CurrentBookingsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMock, setIsMock] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [activeTab, setActiveTab] = useState('Active'); // 'Active' or 'History'

  const load = async (tab) => {
    setLoading(true);
    setError(null);
    try {
      const sheetName = tab === 'History' ? 'History' : 'SmileCare Leads';
      const response = await fetchSheetBookings(sheetName);
      if (response.error) {
        throw new Error(response.error);
      }
      setData(response.data || []);
      setIsMock(response.mock || false);
    } catch (err) {
      console.error(err);
      setError(`Failed to load ${tab} bookings from Google Sheets.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(activeTab);
  }, [activeTab]);

  const handleStatusChange = async (bookingId, newStatus) => {
    if (!bookingId || isMock) return;
    setUpdatingId(bookingId);
    try {
      await updateSheetBookingStatus(bookingId, newStatus);
      await load(activeTab);
    } catch (err) {
      console.error(err);
      alert('Failed to update status: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Bookings CRM
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Live data synchronized from your Google Sheets
          </p>
        </div>
        <button
          onClick={() => load(activeTab)}
          disabled={loading}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-cyan-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          )}
          Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl w-max backdrop-blur-xl">
        <button
          onClick={() => setActiveTab('Active')}
          className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'Active'
              ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-lg'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Active Leads
          </div>
        </button>
        <button
          onClick={() => setActiveTab('History')}
          className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'History'
              ? 'bg-gradient-to-r from-slate-600 to-slate-700 text-white shadow-lg'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <div className="flex items-center gap-2">
            <History className="w-4 h-4" />
            History
          </div>
        </button>
      </div>

      {isMock && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-amber-400 text-sm font-medium">Setup Required</h4>
            <p className="text-amber-400/80 text-xs mt-1">
              Currently showing mock data. To see your live sheet, you need to add your Web App URL to the backend.
            </p>
          </div>
        </div>
      )}

      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm">
          {error}
        </div>
      ) : (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wider border-b border-white/5 bg-white/[0.02]">
                  <th className="px-6 py-4 font-medium">Booking ID</th>
                  <th className="px-6 py-4 font-medium">Patient Details</th>
                  <th className="px-6 py-4 font-medium">Service</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Message</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading && data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-slate-400 text-sm">Syncing with Google Sheets...</span>
                      </div>
                    </td>
                  </tr>
                ) : data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <History className="w-8 h-8 text-slate-600 mb-2" />
                        <p className="text-slate-400 font-medium">No bookings found in {activeTab}</p>
                        <p className="text-slate-500 text-sm">Your sheet '{activeTab === 'History' ? 'History' : 'SmileCare Leads'}' is empty.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  data.map((row, index) => (
                    <tr key={row['Booking ID'] || index} className="hover:bg-white/[0.03] transition-colors group">
                      <td className="px-6 py-4 text-sm font-mono text-cyan-400/80 whitespace-nowrap group-hover:text-cyan-400 transition-colors">
                        {row['Booking ID'] || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-white font-medium whitespace-nowrap">{row['Name'] || '-'}</p>
                        <p className="text-xs text-slate-400 whitespace-nowrap">{row['Email'] || '-'}</p>
                        <p className="text-xs text-slate-500 whitespace-nowrap">{row['Phone'] || '-'}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300 whitespace-nowrap">
                        {row['Service'] || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm text-white">{row['Date'] || '-'}</p>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" />
                          {row['Time'] || '-'}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-400 max-w-[200px] truncate" title={row['Message']}>
                        {row['Message'] || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusSelect
                          value={row['Status']}
                          isMock={isMock}
                          disabled={activeTab === 'History' || updatingId === row['Booking ID']}
                          onChange={(newStatus) => handleStatusChange(row['Booking ID'], newStatus)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
