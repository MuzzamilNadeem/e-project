import React, { useState, useEffect } from 'react';
import { Building, MapPin, CheckCircle2, Shield, Users, Plus, X, Clock, AlertCircle, Sparkles, Send } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';

const BoothManagementPage = () => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [applications, setApplications] = useState([]);
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state for Adding Product / Staff
  const [showProductModal, setShowProductModal] = useState(false);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');

  // Application form state
  const [companyName, setCompanyName] = useState(user?.company || '');
  const [category, setCategory] = useState('Technology');
  const [selectedExpo, setSelectedExpo] = useState('');
  const [description, setDescription] = useState('');

  const fetchBooths = async () => {
    try {
      const res = await axios.get('http://localhost:3000/booth/applications');
      setApplications(res.data || []);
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
      if (res.data.expo?.length > 0) setSelectedExpo(res.data.expo[0].expoTitle);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBooths();
    fetchExpos();

    const socket = io('http://localhost:3000');
    socket.on('booth_updated', () => {
      fetchBooths();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Find user's booth application or fallback to first assigned
  const myBooth = applications.find(a => 
    a.booth_exhibitor?._id === user?.id || 
    a.booth_company?.toLowerCase() === user?.company?.toLowerCase() ||
    a.booth_exhibitor?.auth_email === user?.email
  ) || applications[0] || null;

  const handleApplyBooth = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/booth/apply', {
        exhibitor: user?.id || "650000000000000000000000",
        company: companyName || user?.name || "Tech Innovation Corp",
        category,
        expo: selectedExpo || "Global Tech Summit 2026",
        description,
        docs: []
      });
      setShowApplyModal(false);
      fetchBooths();
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!myBooth) return;

    const currentProducts = myBooth.booth_products || [
      { name: 'Quantum LLM Engine v4', category: 'On-Premise AI Model' }
    ];
    const updatedProducts = [...currentProducts, { name: newProductName, category: newProductCategory }];

    try {
      await axios.patch(`http://localhost:3000/booth/applications/${myBooth._id}/details`, {
        products: updatedProducts
      });
      setShowProductModal(false);
      setNewProductName('');
      setNewProductCategory('');
      fetchBooths();
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    if (!myBooth) return;

    const currentStaff = myBooth.booth_staff || [
      { name: 'Dr. Alex Mercer', role: 'Lead Product Specialist' }
    ];
    const updatedStaff = [...currentStaff, { name: newStaffName, role: newStaffRole }];

    try {
      await axios.patch(`http://localhost:3000/booth/applications/${myBooth._id}/details`, {
        staff: updatedStaff
      });
      setShowStaffModal(false);
      setNewStaffName('');
      setNewStaffRole('');
      fetchBooths();
    } catch (err) {
      console.log(err);
    }
  };

  const displayedProducts = (myBooth?.booth_products && myBooth.booth_products.length > 0)
    ? myBooth.booth_products
    : [
        { name: 'Quantum LLM Engine v4', category: 'On-Premise AI Model' },
        { name: 'Neural Cloud Accelerator', category: 'Hardware Appliance' }
      ];

  const displayedStaff = (myBooth?.booth_staff && myBooth.booth_staff.length > 0)
    ? myBooth.booth_staff
    : [
        { name: 'Dr. Alex Mercer', role: 'Lead Product Specialist' },
        { name: 'Elena Rostova', role: 'Booth Operations Lead' }
      ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Building className="w-6 h-6 text-cyan-600" />
            <span>Exhibitor Booth Management Portal</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            View allocated floor spaces, manage showcased products, submit staff badge requests, and upload documents
          </p>
        </div>

        <button
          onClick={() => setShowApplyModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for New Booth Space</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Booth Allocation Details */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
            <span>Your Reserved Booth Space</span>
            <Link to="/dashboard/floor-plan" className="text-xs text-cyan-600 font-bold hover:underline">
              View Floor Map →
            </Link>
          </h2>

          {myBooth ? (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-cyan-700">
                  {myBooth.booth_assigned && myBooth.booth_assigned !== 'Unassigned' 
                    ? myBooth.booth_assigned 
                    : 'Allocation Pending'}
                </span>
                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold border flex items-center gap-1 ${
                  myBooth.booth_status === 'Approved'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : myBooth.booth_status === 'Pending'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  {myBooth.booth_status === 'Approved' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                  {myBooth.booth_status === 'Pending' && <Clock className="w-3 h-3 text-amber-600" />}
                  {myBooth.booth_status || 'Approved'}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-700 font-medium pt-1">
                <p><strong>Company Name:</strong> {myBooth.booth_company}</p>
                <p><strong>Target Expo:</strong> {myBooth.booth_expo}</p>
                <p><strong>Hall & Section:</strong> {myBooth.booth_hall || 'Hall A - High Tech Pavilion'}</p>
                <p><strong>Space Dimensions:</strong> {myBooth.booth_size || '20ft x 20ft'}</p>
                <p><strong>Category Tier:</strong> {myBooth.booth_category || 'Technology'}</p>
                <p><strong>Rental Price:</strong> <span className="text-emerald-700 font-extrabold">{myBooth.booth_price || '$4,500'}</span></p>
                <p><strong>Included Utilities:</strong> Dual 220V Outlets, 1Gbps Fiber Link, Spotlight Rig</p>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <Building className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No active booth application found.</p>
              <p className="text-xs text-slate-500">Submit a booth application to reserve your floor space.</p>
              <button
                onClick={() => setShowApplyModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs"
              >
                Apply Now
              </button>
            </div>
          )}
        </div>

        {/* Showcased Products & Staff Badges */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Showcased Products & Staff Badges</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowProductModal(true)}
                className="px-2.5 py-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 text-[11px] font-bold transition-colors"
              >
                + Product
              </button>
              <button
                onClick={() => setShowStaffModal(true)}
                className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-bold transition-colors"
              >
                + Staff Badge
              </button>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Products List */}
            <div className="space-y-2">
              <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider block">Featured Products</span>
              <div className="space-y-2">
                {displayedProducts.map((p, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900 block">{p.name}</span>
                      <span className="text-[10px] text-slate-500">{p.category}</span>
                    </div>
                    <span className="px-2 py-1 rounded-lg bg-cyan-100 text-cyan-800 text-[10px] font-extrabold">Featured</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Staff List */}
            <div className="space-y-2 pt-2">
              <span className="font-bold text-slate-500 uppercase text-[10px] tracking-wider block">Approved Staff Members</span>
              <div className="space-y-2">
                {displayedStaff.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900 block">{s.name}</span>
                      <span className="text-[10px] text-slate-500">{s.role}</span>
                    </div>
                    <span className="text-emerald-700 text-[10px] font-extrabold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Badge Issued
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Apply Booth Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-cyan-600" />
                Submit Exhibitor Booth Application
              </h3>
              <button onClick={() => setShowApplyModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplyBooth} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Company / Brand Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                  placeholder="e.g. Quantum AI Systems"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                  <label className="font-bold text-slate-700">Target Expo Event</label>
                  <select
                    value={selectedExpo}
                    onChange={(e) => setSelectedExpo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  >
                    {expos.map(exp => (
                      <option key={exp._id} value={exp.expoTitle}>{exp.expoTitle}</option>
                    ))}
                    {expos.length === 0 && <option>Global Tech Summit 2026</option>}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Booth Description & Special Requirements</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your exhibit product showcase, required electrical hookups, etc."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-4 py-2 rounded-xl font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Showcased Product</h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Product Name</label>
                <input
                  type="text"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  required
                  placeholder="e.g. Quantum LLM Engine v5"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Category / Type</label>
                <input
                  type="text"
                  value={newProductCategory}
                  onChange={(e) => setNewProductCategory(e.target.value)}
                  required
                  placeholder="e.g. Enterprise Software Solution"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setShowProductModal(false)} className="px-4 py-2 font-bold text-slate-500">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-cyan-600 text-white font-bold">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {showStaffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Request Staff Badge</h3>
              <button onClick={() => setShowStaffModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  required
                  placeholder="e.g. Dr. Sarah Vance"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Title / Role</label>
                <input
                  type="text"
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  required
                  placeholder="e.g. Lead Technical Specialist"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setShowStaffModal(false)} className="px-4 py-2 font-bold text-slate-500">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold">Issue Badge</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default BoothManagementPage;
