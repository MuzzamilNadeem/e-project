import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Store,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Building,
  Mail,
  Check,
  X,
  Eye,
  Users,
  Trash2,
  RefreshCw
} from 'lucide-react';
import { io } from 'socket.io-client';

const ExhibitorsPage = () => {
  const [viewMode, setViewMode] = useState('applications'); // 'applications' | 'exhibitors'
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedExhibitor, setSelectedExhibitor] = useState(null);
  const [applications, setApplications] = useState([]);
  const [exhibitorUsers, setExhibitorUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await axios.get('http://localhost:3000/booth/applications');
      setApplications(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchExhibitorUsers = async () => {
    try {
      const res = await axios.get('http://localhost:3000/exhibitors');
      setExhibitorUsers(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    fetchExhibitorUsers();

    const socket = io('http://localhost:3000');
    socket.on('booth_updated', () => {
      fetchApplications();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/booth/applications/${id}/approve`);
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/booth/applications/${id}/reject`);
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  const handleAssignBooth = async (id) => {
    const boothNumber = window.prompt("Enter booth number slot (e.g. A-01, A-02, B-05):");
    if (!boothNumber) return;

    try {
      await axios.patch(`http://localhost:3000/booth/applications/${id}/assign`, { boothNumber });
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUnassignBooth = async (id) => {
    if (!window.confirm("Unassign this booth space?")) return;
    try {
      await axios.patch(`http://localhost:3000/booth/applications/${id}/unassign`);
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteApplication = async (id) => {
    if (!window.confirm("Delete this booth application permanently?")) return;
    try {
      await axios.delete(`http://localhost:3000/booth/applications/${id}`);
      if (selectedExhibitor?._id === id) setSelectedExhibitor(null);
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredApplications = applications
    .filter(e => filterStatus === 'All' || e.booth_status === filterStatus)
    .filter(e =>
      (e.booth_company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.booth_category || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

  const filteredExhibitorUsers = exhibitorUsers.filter(ex =>
    (ex.auth_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (ex.auth_email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Store className="w-6 h-6 text-cyan-600" />
            <span>Exhibitor Management & Applications</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review company registrations, approve applications, assign floor booth spaces, and manage documents
          </p>
        </div>

        <button
          onClick={fetchApplications}
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border border-slate-200 text-xs flex items-center gap-1.5 w-fit"
        >
          <RefreshCw className="w-4 h-4 text-cyan-600" />
          <span>Sync Real-Time Data</span>
        </button>
      </div>

      {/* View Switcher */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs w-fit">
        <button
          onClick={() => setViewMode('applications')}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-bold transition-colors ${
            viewMode === 'applications'
              ? 'bg-white text-cyan-700 border border-slate-200 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building className="w-3.5 h-3.5" />
          Booth Applications ({applications.length})
        </button>
        <button
          onClick={() => setViewMode('exhibitors')}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-bold transition-colors ${
            viewMode === 'exhibitors'
              ? 'bg-white text-cyan-700 border border-slate-200 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          Exhibitor Directory ({exhibitorUsers.length})
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              viewMode === 'applications'
                ? "Search applications by company or category..."
                : "Search exhibitors by name or email..."
            }
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          />
        </div>

        {viewMode === 'applications' && (
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs">
            {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  filterStatus === status
                    ? 'bg-white text-cyan-700 border border-slate-200 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Booth Applications Table */}
      {viewMode === 'applications' && (
        <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="py-3.5 px-4 font-bold">Company</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Applied Expo</th>
                  <th className="py-3.5 px-4 font-bold">Assigned Booth</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading && (
                  <tr><td colSpan={6} className="py-6 text-center text-slate-400">Loading applications...</td></tr>
                )}

                {!loading && filteredApplications.length === 0 && (
                  <tr><td colSpan={6} className="py-6 text-center text-slate-400">No applications found</td></tr>
                )}

                {filteredApplications.map((exhibitor) => (
                  <tr key={exhibitor._id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 font-bold text-sm shrink-0">
                          {exhibitor.booth_company ? exhibitor.booth_company.charAt(0) : 'E'}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{exhibitor.booth_company}</div>
                          <span className="text-[11px] text-slate-500 block font-normal">
                            {exhibitor.booth_exhibitor?.auth_email || 'exhibitor@eventsphere.io'}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                        {exhibitor.booth_category}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-slate-700 font-medium">{exhibitor.booth_expo}</td>

                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-cyan-700 font-bold">{exhibitor.booth_assigned}</span>
                        <button
                          onClick={() => handleAssignBooth(exhibitor._id)}
                          title="Assign or Change Booth Slot"
                          className="text-slate-500 hover:text-cyan-600 text-[10px] font-semibold"
                        >
                          [Assign]
                        </button>
                        {exhibitor.booth_assigned && exhibitor.booth_assigned !== 'Unassigned' && (
                          <button
                            onClick={() => handleUnassignBooth(exhibitor._id)}
                            title="Unassign"
                            className="text-slate-400 hover:text-rose-600 text-[10px]"
                          >
                            [Unassign]
                          </button>
                        )}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold border ${
                          exhibitor.booth_status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : exhibitor.booth_status === 'Pending'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {exhibitor.booth_status === 'Approved' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        {exhibitor.booth_status === 'Pending' && <Clock className="w-3 h-3 text-amber-600" />}
                        {exhibitor.booth_status === 'Rejected' && <XCircle className="w-3 h-3 text-rose-600" />}
                        {exhibitor.booth_status}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {exhibitor.booth_status === 'Pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(exhibitor._id)}
                              title="Approve Exhibitor Application"
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(exhibitor._id)}
                              title="Reject Application"
                              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => setSelectedExhibitor(exhibitor)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold border border-slate-200 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5 text-cyan-600" />
                          <span>View Details</span>
                        </button>

                        <button
                          onClick={() => handleDeleteApplication(exhibitor._id)}
                          title="Delete Application"
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Exhibitor Directory Table */}
      {viewMode === 'exhibitors' && (
        <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="py-3.5 px-4 font-bold">Name</th>
                  <th className="py-3.5 px-4 font-bold">Email</th>
                  <th className="py-3.5 px-4 font-bold">Role</th>
                  <th className="py-3.5 px-4 font-bold">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingUsers && (
                  <tr><td colSpan={4} className="py-6 text-center text-slate-400">Loading exhibitors...</td></tr>
                )}

                {!loadingUsers && filteredExhibitorUsers.length === 0 && (
                  <tr><td colSpan={4} className="py-6 text-center text-slate-400">No exhibitor accounts found</td></tr>
                )}

                {filteredExhibitorUsers.map((ex) => (
                  <tr key={ex._id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 font-bold text-sm shrink-0">
                          {ex.auth_name ? ex.auth_name.charAt(0) : 'E'}
                        </div>
                        <span>{ex.auth_name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-600">{ex.auth_email}</td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 text-[11px] font-semibold border border-cyan-200">
                        {ex.auth_role}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-500">
                      {ex.createdAt ? new Date(ex.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedExhibitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-50 text-cyan-700 border border-cyan-200">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{selectedExhibitor.booth_company}</h3>
                  <span className="text-xs text-slate-500">Application ID: {selectedExhibitor._id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedExhibitor(null)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {selectedExhibitor.booth_description && (
                <p className="text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  {selectedExhibitor.booth_description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="font-bold text-slate-500 block uppercase text-[10px] tracking-wider">Contact Details</span>
                  <div className="space-y-1 text-slate-700">
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-cyan-600" />
                      {selectedExhibitor.booth_exhibitor?.auth_email || 'exhibitor@eventsphere.io'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-bold text-slate-500 block uppercase text-[10px] tracking-wider">Booth Space Assignment</span>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-mono text-cyan-700 font-bold text-sm">{selectedExhibitor.booth_assigned}</span>
                    <button
                      onClick={() => handleAssignBooth(selectedExhibitor._id)}
                      className="px-2.5 py-1 rounded-lg bg-cyan-100 text-cyan-800 border border-cyan-200 text-[10px] font-bold"
                    >
                      Assign / Re-assign
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedExhibitor(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Close Window
              </button>
              {selectedExhibitor.booth_status === 'Pending' && (
                <button
                  onClick={() => {
                    handleApprove(selectedExhibitor._id);
                    setSelectedExhibitor(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20"
                >
                  Approve Application
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExhibitorsPage;