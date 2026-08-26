import React, { useState, useEffect } from 'react';
import {
  Map,
  Layers,
  Building,
  Info,
  Zap,
  Maximize2,
  RefreshCw,
  Calendar,
  X,
  CheckCircle2,
  AlertCircle,
  Trash2,
  UserCheck,
  Plus
} from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';

const FloorPlanPage = () => {
  const [selectedBooth, setSelectedBooth] = useState(null);
  const [dbApplications, setDbApplications] = useState([]);
  const [expos, setExpos] = useState([]);
  const [selectedExpo, setSelectedExpo] = useState('All');
  const [loading, setLoading] = useState(true);

  // Allocation Modal State
  const [showAllocateModal, setShowAllocateModal] = useState(false);
  const [allocatingBoothId, setAllocatingBoothId] = useState(null);
  const [targetApplicationId, setTargetApplicationId] = useState('');
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCategory, setNewCategory] = useState('Technology');
  const [newExpoName, setNewExpoName] = useState('');
  const [submittingAllocation, setSubmittingAllocation] = useState(false);

  const defaultBoothsGrid = [
    { id: 'A-01', hall: 'Hall A', type: 'VIP Corner', size: '20x20 ft', status: 'Available', exhibitor: 'None', price: '$4,500' },
    { id: 'A-02', hall: 'Hall A', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$2,200' },
    { id: 'A-03', hall: 'Hall A', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$2,000' },
    { id: 'A-04', hall: 'Hall A', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$2,200' },
    { id: 'A-05', hall: 'Hall A', type: 'VIP Stage', size: '25x25 ft', status: 'Available', exhibitor: 'None', price: '$8,000' },
    { id: 'A-06', hall: 'Hall A', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$2,000' },

    { id: 'B-01', hall: 'Hall B', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$1,800' },
    { id: 'B-02', hall: 'Hall B', type: 'Corner', size: '15x15 ft', status: 'Available', exhibitor: 'None', price: '$3,100' },
    { id: 'B-03', hall: 'Hall B', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$1,800' },
    { id: 'B-04', hall: 'Hall B', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$1,800' },
    { id: 'B-05', hall: 'Hall B', type: 'Corner', size: '15x15 ft', status: 'Available', exhibitor: 'None', price: '$3,200' },
    { id: 'B-06', hall: 'Hall B', type: 'Standard', size: '10x10 ft', status: 'Available', exhibitor: 'None', price: '$1,800' },
  ];

  const fetchBoothData = async () => {
    try {
      const res = await axios.get('http://localhost:3000/booth/applications');
      setDbApplications(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchExpos = async () => {
    try {
      const res = await axios.get('http://localhost:3000/getexpo');
      setExpos(res.data.expo || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBoothData();
    fetchExpos();

    const socket = io('http://localhost:3000');
    socket.on('booth_updated', () => {
      fetchBoothData();
    });

    socket.on('expo_updated', () => {
      fetchExpos();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Merge live database booth allocations with default grid layout
  const boothsGrid = defaultBoothsGrid.map(booth => {
    const assignedApp = dbApplications.find(app => app.booth_assigned === booth.id);
    if (assignedApp) {
      return {
        ...booth,
        status: assignedApp.booth_status === 'Approved' ? 'Occupied' : 'Reserved',
        exhibitor: assignedApp.booth_company,
        applicationId: assignedApp._id,
        category: assignedApp.booth_category,
        expo: assignedApp.booth_expo,
        description: assignedApp.booth_description
      };
    }
    return booth;
  });

  const openAllocationModal = (booth) => {
    setAllocatingBoothId(booth.id);
    setSelectedBooth(booth);
    setNewCompanyName('');
    setTargetApplicationId('');
    setShowAllocateModal(true);
  };

  const handleConfirmAllocation = async (e) => {
    e.preventDefault();
    setSubmittingAllocation(true);

    try {
      if (targetApplicationId) {
        // Assign booth slot to an existing pending/unassigned application
        await axios.patch(`http://localhost:3000/booth/applications/${targetApplicationId}/assign`, {
          boothNumber: allocatingBoothId,
          status: 'Approved'
        });
      } else if (newCompanyName) {
        // Submit and allocate directly
        const storedUser = localStorage.getItem('user');
        const parsedUser = storedUser ? JSON.parse(storedUser) : null;
        const exhibitorId = parsedUser?.id || "650000000000000000000000";

        await axios.post('http://localhost:3000/booth/apply', {
          exhibitor: exhibitorId,
          company: newCompanyName,
          category: newCategory,
          expo: newExpoName || (expos[0]?.expoTitle || "Tech & AI Global Expo 2026"),
          description: "Allocated via Interactive Floor Plan",
          assigned: allocatingBoothId,
          status: "Approved",
          docs: []
        });
      }

      setShowAllocateModal(false);
      fetchBoothData();
    } catch (err) {
      console.log(err);
    } finally {
      setSubmittingAllocation(false);
    }
  };

  const handleUnassignBooth = async (applicationId) => {
    if (!applicationId) return;
    if (!window.confirm("Are you sure you want to unassign this booth space?")) return;

    try {
      await axios.patch(`http://localhost:3000/booth/applications/${applicationId}/unassign`);
      setSelectedBooth(null);
      fetchBoothData();
    } catch (err) {
      console.log(err);
    }
  };

  const unassignedApps = dbApplications.filter(a => !a.booth_assigned || a.booth_assigned === 'Unassigned');

  const occupiedCount = boothsGrid.filter(b => b.status === 'Occupied').length;
  const reservedCount = boothsGrid.filter(b => b.status === 'Reserved').length;
  const availableCount = boothsGrid.filter(b => b.status === 'Available').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Map className="w-6 h-6 text-cyan-600" />
            <span>Interactive Floor Plan & Booth Space Allocator</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time visual map for allocating hall booth spaces, inspecting exhibitor assignments, and live socket sync
          </p>
        </div>

        {/* Legend & Refresh */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-700">Available ({availableCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-cyan-500" />
            <span className="text-slate-700">Occupied ({occupiedCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-slate-700">Reserved ({reservedCount})</span>
          </div>
          <button
            onClick={fetchBoothData}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
            title="Refresh Live Data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expo Filter & Summary Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Calendar className="w-4 h-4 text-cyan-600" />
          <span>Active Expo Floor Map:</span>
          <select
            value={selectedExpo}
            onChange={(e) => setSelectedExpo(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          >
            <option value="All">All Expo Events</option>
            {expos.map(exp => (
              <option key={exp._id} value={exp.expoTitle}>{exp.expoTitle}</option>
            ))}
          </select>
        </div>

        {unassignedApps.length > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold border border-amber-200 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {unassignedApps.length} Pending Unassigned Applications
            </span>
          </div>
        )}
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Visual Map Layout */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-600" />
              Expo Hall Interactive Layout Map
            </span>
            <span className="text-[11px] font-mono text-cyan-700 font-bold">
              Total 12 Spaces ({availableCount} Free)
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">

            {/* Hall A Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-1">
                <span className="font-extrabold text-cyan-700 uppercase tracking-widest">Hall A - High Tech Pavilion</span>
                <span className="text-slate-400 font-medium">Main Stage & Keynote Lounge</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {boothsGrid.filter(b => b.hall === 'Hall A').map((booth) => (
                  <button
                    key={booth.id}
                    onClick={() => setSelectedBooth(booth)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${
                      selectedBooth?.id === booth.id ? 'ring-2 ring-cyan-500 scale-[1.02]' : ''
                    } ${
                      booth.status === 'Available'
                        ? 'bg-emerald-50 border-emerald-200 hover:border-emerald-400'
                        : booth.status === 'Occupied'
                        ? 'bg-cyan-50 border-cyan-200 hover:border-cyan-400'
                        : 'bg-amber-50 border-amber-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-extrabold text-slate-900 text-sm">{booth.id}</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        booth.status === 'Available' ? 'bg-emerald-500' : booth.status === 'Occupied' ? 'bg-cyan-500' : 'bg-amber-500'
                      }`} />
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate font-semibold">{booth.type} ({booth.size})</span>
                    <span className="text-[11px] font-bold text-slate-800 block truncate mt-1">
                      {booth.exhibitor !== 'None' ? booth.exhibitor : 'Free Booth Space'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hall B Section */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs border-b border-slate-200 pb-1">
                <span className="font-extrabold text-blue-700 uppercase tracking-widest">Hall B - Innovation Arena</span>
                <span className="text-slate-400 font-medium">B2B Networking Hub</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {boothsGrid.filter(b => b.hall === 'Hall B').map((booth) => (
                  <button
                    key={booth.id}
                    onClick={() => setSelectedBooth(booth)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${
                      selectedBooth?.id === booth.id ? 'ring-2 ring-cyan-500 scale-[1.02]' : ''
                    } ${
                      booth.status === 'Available'
                        ? 'bg-emerald-50 border-emerald-200 hover:border-emerald-400'
                        : booth.status === 'Occupied'
                        ? 'bg-cyan-50 border-cyan-200 hover:border-cyan-400'
                        : 'bg-amber-50 border-amber-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-extrabold text-slate-900 text-sm">{booth.id}</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        booth.status === 'Available' ? 'bg-emerald-500' : booth.status === 'Occupied' ? 'bg-cyan-500' : 'bg-amber-500'
                      }`} />
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate font-semibold">{booth.type} ({booth.size})</span>
                    <span className="text-[11px] font-bold text-slate-800 block truncate mt-1">
                      {booth.exhibitor !== 'None' ? booth.exhibitor : 'Free Booth Space'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Inspector Panel */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Booth Space Inspector</h2>
            <p className="text-xs text-slate-500">Click any booth tile on map to manage allocation</p>
          </div>

          {selectedBooth ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-extrabold text-slate-900">{selectedBooth.id}</span>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                    selectedBooth.status === 'Available'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-cyan-50 text-cyan-700 border-cyan-200'
                  }`}>
                    {selectedBooth.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-slate-700 font-medium">
                  <p><strong className="text-slate-500">Hall Section:</strong> {selectedBooth.hall}</p>
                  <p><strong className="text-slate-500">Tier:</strong> {selectedBooth.type}</p>
                  <p><strong className="text-slate-500">Dimensions:</strong> {selectedBooth.size}</p>
                  <p><strong className="text-slate-500">Price:</strong> <span className="text-emerald-700 font-extrabold">{selectedBooth.price}</span></p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider block">Allocated Exhibitor</span>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <Building className="w-5 h-5 text-cyan-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">{selectedBooth.exhibitor}</span>
                    <span className="text-[10px] text-slate-500">
                      {selectedBooth.category ? `Category: ${selectedBooth.category}` : 'Real-Time Database Sync'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Utility Specs */}
              <div className="space-y-2">
                <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider block">Booth Amenities</span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span className="font-medium text-slate-700">220V Power Hookup</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-cyan-600" />
                    <span className="font-medium text-slate-700">1Gbps Fiber Link</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {selectedBooth.status === 'Available' ? (
                  <button
                    onClick={() => openAllocationModal(selectedBooth)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold shadow-md shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Allocate / Assign Booth</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openAllocationModal(selectedBooth)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold border border-slate-200 transition-all"
                    >
                      Re-assign
                    </button>
                    {selectedBooth.applicationId && (
                      <button
                        onClick={() => handleUnassignBooth(selectedBooth.applicationId)}
                        className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 transition-all flex items-center gap-1"
                        title="Free Up Booth Space"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Unassign</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="py-16 text-center space-y-3 text-slate-400">
              <Info className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-xs font-medium">Select any booth tile on the layout map to inspect or modify allocation.</p>
            </div>
          )}
        </div>

      </div>

      {/* Allocation Modal */}
      {showAllocateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Map className="w-5 h-5 text-cyan-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Allocate Space: {allocatingBoothId}
                </h3>
              </div>
              <button onClick={() => setShowAllocateModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmAllocation} className="space-y-4 text-xs">
              
              {/* Option A: Pick from Pending Unassigned Applications */}
              {unassignedApps.length > 0 && (
                <div className="space-y-1.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <label className="font-bold text-slate-800 block">Option 1: Assign Pending Exhibitor Application</label>
                  <select
                    value={targetApplicationId}
                    onChange={(e) => {
                      setTargetApplicationId(e.target.value);
                      if (e.target.value) setNewCompanyName('');
                    }}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 font-semibold"
                  >
                    <option value="">-- Select Pending Application --</option>
                    {unassignedApps.map(app => (
                      <option key={app._id} value={app._id}>
                        {app.booth_company} ({app.booth_category})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Option B: Enter New Company Direct Allocation */}
              <div className="space-y-3">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
                  {unassignedApps.length > 0 ? '— OR Direct Allocation —' : 'Direct Exhibitor Assignment'}
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Company Name</label>
                  <input
                    type="text"
                    value={newCompanyName}
                    onChange={(e) => {
                      setNewCompanyName(e.target.value);
                      if (e.target.value) setTargetApplicationId('');
                    }}
                    placeholder="e.g. Apex Robotics Corp"
                    required={!targetApplicationId}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    >
                      <option>Technology</option>
                      <option>Fintech & Banking</option>
                      <option>Clean Energy</option>
                      <option>Robotics</option>
                      <option>Healthcare Tech</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Expo Event</label>
                    <select
                      value={newExpoName}
                      onChange={(e) => setNewExpoName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    >
                      {expos.map(exp => (
                        <option key={exp._id} value={exp.expoTitle}>{exp.expoTitle}</option>
                      ))}
                      {expos.length === 0 && <option>Global Tech Summit 2026</option>}
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAllocateModal(false)}
                  className="px-4 py-2 rounded-xl font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingAllocation}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20 disabled:opacity-50"
                >
                  {submittingAllocation ? 'Confirming...' : 'Save Allocation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default FloorPlanPage;
