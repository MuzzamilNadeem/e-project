import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiCheck, FiX, FiTrash2, FiSearch, FiBuilding, FiMail, FiPhone } from 'react-icons/fi';

const ExhibitorList = () => {
  const [exhibitors, setExhibitors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetchExhibitors();
  }, []);

  const fetchExhibitors = async () => {
    try {
      const res = await axios.get('/api/exhibitors');
      setExhibitors(res.data);
    } catch (err) {
      console.error('Error fetching exhibitors', err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(`/api/exhibitors/${id}/status`, { status });
      fetchExhibitors();
    } catch (err) {
      console.error('Error updating status', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this exhibitor?')) {
      try {
        await axios.delete(`/api/exhibitors/${id}`);
        fetchExhibitors();
      } catch (err) {
        console.error('Error deleting exhibitor', err);
      }
    }
  };

  const filteredExhibitors = exhibitors.filter(item => {
    const matchesSearch = item.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Exhibitor Registrations</h1>
          <p className="text-sm text-gray-500">View and manage incoming event exhibitor applications.</p>
        </div>
        
        {/* Search and Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search company..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-xs font-semibold text-gray-600 uppercase tracking-wider">
                <th className="p-4">Company</th>
                <th className="p-4">Contact Person</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Assigned Booth</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredExhibitors.length > 0 ? (
                filteredExhibitors.map((exhibitor) => (
                  <tr key={exhibitor._id} className="hover:bg-gray-50/50 transition">
                    <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                        {exhibitor.companyName.charAt(0)}
                      </div>
                      <div>
                        <p>{exhibitor.companyName}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1"><FiMail size={12}/> {exhibitor.email}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <p>{exhibitor.contactPerson}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1"><FiPhone size={12}/> {exhibitor.phone}</p>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                        {exhibitor.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        exhibitor.status === 'Approved' ? 'bg-green-100 text-green-700' :
                        exhibitor.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {exhibitor.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-medium">
                      {exhibitor.assignedBooth ? (
                        <span className="text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                          Booth #{exhibitor.assignedBooth.boothNumber}
                        </span>
                      ) : (
                        <span className="text-gray-400 italic text-xs">Not Assigned</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {exhibitor.status !== 'Approved' && (
                          <button 
                            onClick={() => handleStatusChange(exhibitor._id, 'Approved')} 
                            title="Approve"
                            className="p-1.5 bg-green-50 text-green-600 rounded-md hover:bg-green-100 transition"
                          >
                            <FiCheck size={16} />
                          </button>
                        )}
                        {exhibitor.status !== 'Rejected' && (
                          <button 
                            onClick={() => handleStatusChange(exhibitor._id, 'Rejected')} 
                            title="Reject"
                            className="p-1.5 bg-yellow-50 text-yellow-600 rounded-md hover:bg-yellow-100 transition"
                          >
                            <FiX size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(exhibitor._id)} 
                          title="Delete"
                          className="p-1.5 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-400">No exhibitors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExhibitorList;