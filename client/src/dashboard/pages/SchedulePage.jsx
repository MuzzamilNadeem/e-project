import React, { useEffect, useState } from 'react';
import {
  Clock,
  Plus,
  MapPin,
  Edit3,
  Trash2,
  X,
  Calendar,
  Filter,
  Check
} from 'lucide-react';
import axios from 'axios';

const SchedulePage = () => {
  const [expoList, setExpoList] = useState([]);
  const [sessionData, setSessionData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedExpoId, setSelectedExpoId] = useState('All');
  const [selectedDayFilter, setSelectedDayFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  /* add-session form state */
  const [newSessionExpoId, setNewSessionExpoId] = useState('');
  const [eventDay, setEventDay] = useState("Day 1");
  const [sessionTopic, setSessionTopic] = useState("");
  const [speakerName, setSpeakerName] = useState("");
  const [speakerTitle, setSpeakerTitle] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  /* edit state */
  const [updateSchedule, setUpdateSchedule] = useState(null);
  const [editDay, setEditDay] = useState();
  const [editTime, setEditTime] = useState();
  const [editLocation, setEditLocation] = useState();

  const fetchExpos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/getexpo");
      setExpoList(res.data.expo);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchSessions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/getsession");
      setSessionData(res.data.schedule);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpos();
    fetchSessions();
  }, []);

  const currentExpo = expoList.find(e => e._id === selectedExpoId);

  const filteredSessions = sessionData.filter(session => {
    const matchesExpo = selectedExpoId === 'All' ? true : session.expo?._id === selectedExpoId;
    const matchesDay = selectedDayFilter === 'All' ? true : session.eventDay === selectedDayFilter;
    return matchesExpo && matchesDay;
  });

  const handleSubmission = async (e) => {
    e.preventDefault();

    if (!newSessionExpoId) {
      console.log("Please select an expo event for this session");
      return;
    }

    try {
      await axios.post("http://localhost:3000/addsession", {
        expoId: newSessionExpoId,
        eventDay,
        sessionTopic,
        speakerName,
        speakerTitle,
        time,
        location
      });

      setEventDay("Day 1");
      setSessionTopic("");
      setSpeakerName("");
      setSpeakerTitle("");
      setTime("");
      setLocation("");
      setShowAddModal(false);

      fetchSessions();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/deletesession/${id}`);
      fetchSessions();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = (e) => {
    setUpdateSchedule(e._id);
    setEditDay(e.eventDay);
    setEditLocation(e.location);
    setEditTime(e.time);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:3000/updatesession/${id}`, {
        editDay, editLocation, editTime
      });
      setUpdateSchedule(null);
      fetchSessions();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Clock className="w-6 h-6 text-cyan-600" />
            <span>Event Schedule & Session Builder</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Filter by created Expo Events, manage time slots, and assign keynote speakers to sessions
          </p>
        </div>

        <button
          onClick={() => {
            setNewSessionExpoId(selectedExpoId === 'All' ? (expoList[0]?._id || '') : selectedExpoId);
            setShowAddModal(true);
          }}
          disabled={expoList.length === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
        >
          <Plus className="w-4 h-4" />
          <span>Add Session to Expo</span>
        </button>
      </div>

      {/* EXPO EVENT SELECTION FILTER BAR */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-cyan-600" />
            <span>Select Expo Event:</span>
          </label>
          <span className="text-xs text-slate-500 font-semibold">
            Showing {filteredSessions.length} sessions
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          <button
            onClick={() => {
              setSelectedExpoId('All');
              setSelectedDayFilter('All');
            }}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedExpoId === 'All'
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            All Expo Events
          </button>

          {expoList.map((expo) => (
            <button
              key={expo._id}
              onClick={() => {
                setSelectedExpoId(expo._id);
                setSelectedDayFilter('All');
              }}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedExpoId === expo._id
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20 ring-2 ring-cyan-500/30'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{expo.expoTitle}</span>
            </button>
          ))}
        </div>
      </div>

      {/* SELECTED EXPO DETAILS BANNER */}
      {selectedExpoId !== 'All' && currentExpo && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 text-white shadow-md space-y-2 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold border border-cyan-500/30 uppercase tracking-wider">
                {currentExpo.theme}
              </span>
              <h2 className="text-lg font-bold text-white mt-1">{currentExpo.expoTitle}</h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 mt-1">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {currentExpo.startDate} - {currentExpo.endDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" /> {currentExpo.location}
                </span>
              </div>
            </div>

            <div className="shrink-0 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
              <span className="text-xs text-cyan-200 block font-semibold">Total Sessions</span>
              <span className="text-xl font-extrabold text-white">
                {sessionData.filter(s => s.expo?._id === currentExpo._id).length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* DAY FILTER SUBNAV */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 w-fit shadow-xs">
        {['All', 'Day 1', 'Day 2', 'Day 3'].map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDayFilter(day)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDayFilter === day
                ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {day === 'All' ? 'All Event Days' : day}
          </button>
        ))}
      </div>

      {/* Sessions Agenda Timeline List */}
      <div className="space-y-4">
        {loading && (
          <div className="py-12 text-center text-slate-400 text-sm">Loading sessions...</div>
        )}

        {!loading && filteredSessions.length > 0 ? (
          filteredSessions.map((e) => (
            <div
              key={e._id}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-cyan-400 transition-all duration-300 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 group"
            >
              {/* Left: Time & Stage Indicator */}
              <div className="md:w-64 shrink-0 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-extrabold text-cyan-800">
                  <Clock className="w-3.5 h-3.5 text-cyan-600" />
                  {updateSchedule === e._id ? (
                    <input
                      type="text"
                      value={editTime}
                      onChange={(ev) => setEditTime(ev.target.value)}
                      className="bg-white border border-cyan-200 rounded-md px-2 py-0.5 text-cyan-800 font-bold w-32 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    />
                  ) : (
                    <span>{e.time}</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold uppercase">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  {updateSchedule === e._id ? (
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(ev) => setEditLocation(ev.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-md px-2 py-0.5 text-slate-700 font-semibold w-32 normal-case focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    />
                  ) : (
                    <span>{e.location} :</span>
                  )}
                  <span>{e.speakerTitle}</span>
                </div>

                {e.expo && (
                  <div className="text-[10px] text-cyan-700 font-bold bg-slate-50 px-2 py-0.5 rounded border border-slate-200 w-fit">
                    Event: {e.expo.expoTitle}
                  </div>
                )}
              </div>

              {/* Middle: Session Details & Speaker info */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  {updateSchedule === e._id ? (
                    <select
                      value={editDay}
                      onChange={(ev) => setEditDay(ev.target.value)}
                      className="px-2.5 py-0.5 rounded-md bg-white text-slate-700 text-[10px] font-bold uppercase tracking-wider border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    >
                      <option value="Day 1">Day 1</option>
                      <option value="Day 2">Day 2</option>
                      <option value="Day 3">Day 3</option>
                    </select>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                      {e.eventDay}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                  {e.sessionTopic}
                </h3>

                <div className="flex items-center gap-3 pt-1">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-500/30"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-slate-800 block">{e.speakerName}</span>
                    <span className="text-slate-500 text-[10px] font-medium">{e.speakerTitle}</span>
                  </div>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-2 self-start md:self-center">
                {updateSchedule === e._id ? (
                  <>
                    <button
                      title="Save Session"
                      onClick={() => handleSave(e._id)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      title="Cancel Edit"
                      onClick={() => setUpdateSchedule(null)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors border border-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      title="Edit Session"
                      onClick={() => handleUpdate(e)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      title="Delete Session"
                      onClick={() => handleDelete(e._id)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors border border-slate-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          !loading && (
            <div className="py-12 text-center rounded-3xl bg-white border border-slate-200 space-y-2">
              <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No sessions scheduled for this filter.</p>
              <p className="text-xs text-slate-400">Click "Add Session to Expo" to create a session for this event.</p>
            </div>
          )
        )}
      </div>

      {/* Add New Session Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-600" />
                <h3 className="text-base font-bold text-slate-900">Add New Event Session</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmission} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Assign to Expo Event</label>
                <select
                  value={newSessionExpoId}
                  onChange={(e) => setNewSessionExpoId(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                >
                  <option value="" disabled>Select an expo event</option>
                  {expoList.map((expo) => (
                    <option key={expo._id} value={expo._id}>
                      {expo.expoTitle} ({expo.startDate})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Event Day</label>
                <select
                  value={eventDay}
                  onChange={(e) => setEventDay(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                >
                  <option value="Day 1">Day 1</option>
                  <option value="Day 2">Day 2</option>
                  <option value="Day 3">Day 3</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Session Topic / Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI-Powered Medical Robotics Showcase"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  value={sessionTopic}
                  onChange={(e) => setSessionTopic(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Speaker Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Robert Lang"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    value={speakerName}
                    onChange={(e) => setSpeakerName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Speaker Title / Role</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Founder, MedRobotics"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    value={speakerTitle}
                    onChange={(e) => setSpeakerTitle(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Time Slot</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 02:00 PM - 03:30 PM"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Stage / Room Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Main Hall A"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-md shadow-cyan-500/20"
                >
                  Save Session to Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulePage;