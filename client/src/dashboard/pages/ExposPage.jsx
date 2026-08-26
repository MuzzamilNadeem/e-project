import React, { useEffect, useState } from 'react';
import {
  Calendar,
  MapPin,
  Plus,
  Edit3,
  Trash2,
  Search,
  Sparkles,
  Check,
  X
} from 'lucide-react';
import axios from 'axios';

const ExposPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  /* create form state */
  const [expoTitle, setExpoTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [theme, setTheme] = useState("");
  const [booth, setBooth] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [image, setImage] = useState(null);

  /* fetched data */
  const [expoData, setExpoData] = useState([]);
  const [loading, setLoading] = useState(true);

  /* search + status filter */
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  /* edit state */
  const [updateEvent, setUpdateEvent] = useState(null);
  const [editStartDate, setEditStartDate] = useState();
  const [editEndDate, setEditEndDate] = useState();
  const [editStatus, setEditStatus] = useState();
  const [editLocation, setEditLocation] = useState();

  const fetchExpo = async () => {
    try {
      const response = await axios.get("http://localhost:3000/getexpo");
      console.log(response.data.expo);
      setExpoData(response.data.expo);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpo();
  }, []);

  const handleSubmission = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("expoTitle", expoTitle);
      formData.append("startDate", startDate);
      formData.append("endDate", endDate);
      formData.append("location", location);
      formData.append("theme", theme);
      formData.append("booth", booth);
      formData.append("description", description);
      formData.append("image", image);
      formData.append("status", status);

      await axios.post("http://localhost:3000/addexpo", formData);

      setExpoTitle("");
      setStartDate("");
      setEndDate("");
      setLocation("");
      setTheme("");
      setBooth("");
      setDescription("");
      setImage(null);
      setStatus("Active");
      setShowCreateModal(false);

      fetchExpo();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = (e) => {
    setUpdateEvent(e._id);
    setEditStatus(e.status);
    setEditStartDate(e.startDate);
    setEditEndDate(e.endDate);
    setEditLocation(e.location);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:3000/updateexpo/${id}`, {
        editStatus, editStartDate, editEndDate, editLocation
      });
      setUpdateEvent(null);

      const response = await axios.get("http://localhost:3000/getexpo");
      console.log(response.data.expo);
      setExpoData(response.data.expo);

    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/deleteexpo/${id}`);

      const response = await axios.get("http://localhost:3000/getexpo");
      console.log(response.data.expo);
      setExpoData(response.data.expo);

    } catch (err) {
      console.log(err);
    }
  };

  const filteredExpos = expoData
    .filter(e => statusFilter === 'All' || e.status === statusFilter)
    .filter(e =>
      e.expoTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.theme.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-cyan-600" />
            <span>Expo Event Management</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, and orchestrate global expo conventions and booth space allocations
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Expo</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search expos by title, location, or theme..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs">
          {['All', 'Active', 'Upcoming', 'Draft'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${statusFilter === s
                  ? 'bg-white text-cyan-700 border border-slate-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Expos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && (
          <div className="col-span-full py-12 text-center text-slate-400 text-sm">Loading expos...</div>
        )}

        {!loading && filteredExpos.length === 0 && (
          <div className="col-span-full py-12 text-center rounded-3xl bg-white border border-slate-200 space-y-2">
            <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-bold text-slate-700">No expos match your filters.</p>
          </div>
        )}

        {filteredExpos.map((e) => (
          <div
            key={e._id}
            className="rounded-3xl bg-white border border-slate-200 overflow-hidden hover:border-cyan-400 transition-all duration-300 shadow-sm hover:shadow-md group flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={`http://localhost:3000/uploads/${e.image}`}
                  alt={e.expoTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                {updateEvent === e._id ? (
                  <select
                    value={editStatus}
                    onChange={(ev) => setEditStatus(ev.target.value)}
                    required
                    className="absolute top-3 right-3 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  >
                    <option value="Active">Active</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Draft">Draft</option>
                  </select>
                ) : (
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border shadow-sm ${e.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : e.status === 'Upcoming'
                          ? 'bg-cyan-50 text-cyan-700 border-cyan-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                  >
                    {e.status}
                  </span>
                )}
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-bold text-slate-900 tracking-tight line-clamp-1 group-hover:text-cyan-600 transition-colors">
                  {e.expoTitle}
                </h3>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    {updateEvent === e._id ? (
                      <input
                        type="date"
                        value={editStartDate}
                        onChange={(ev) => setEditStartDate(ev.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                      />
                    ) : (
                      <span>{e.startDate}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    {updateEvent === e._id ? (
                      <input
                        type="date"
                        value={editEndDate}
                        onChange={(ev) => setEditEndDate(ev.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                      />
                    ) : (
                      <span>{e.endDate}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    {updateEvent === e._id ? (
                      <input
                        type="text"
                        value={editLocation}
                        onChange={(ev) => setEditLocation(ev.target.value)}
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                      />
                    ) : (
                      <span className="truncate">{e.location}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate font-semibold text-slate-700">Theme: {e.theme}</span>
                    <span className="truncate font-semibold text-slate-700">Booth Space {e.booth}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {updateEvent === e._id ? (
                  <>
                    <button
                      title="Save Changes"
                      onClick={() => handleSave(e._id)}
                      className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      title="Cancel Edit"
                      onClick={() => setUpdateEvent(null)}
                      className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors border border-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      title="Edit Expo Details"
                      onClick={() => handleUpdate(e)}
                      className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      title="Delete Expo"
                      onClick={() => handleDelete(e._id)}
                      className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors border border-slate-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create New Expo Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-600" />
                <h3 className="text-base font-bold text-slate-900">Create New Expo Event</h3>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmission} className="space-y-4 text-xs" encType="multipart/form-data">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Expo Title</label>
                <input
                  type="text"
                  value={expoTitle}
                  onChange={(e) => setExpoTitle(e.target.value)}
                  required
                  placeholder="e.g. World FinTech & Banking Expo 2026"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Booth Space</label>
                <input
                  type="Number"
                  value={booth}
                  onChange={(e) => setBooth(e.target.value)}
                  required
                  min="30"
                  max="50"
                  placeholder="e.g. from 30 - 50...."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Image Upload</label>
                  <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  >
                    <option value="Active">Active</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Location Venue</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    placeholder="e.g. Metro Expo Center, NY"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Theme / Focus</label>
                  <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    required
                    placeholder="e.g. AI & Digital Banking"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>
              </div>



              <div className="space-y-1">
                <label className="font-bold text-slate-700">Expo Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="Overview description of the event..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Save Expo Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExposPage;