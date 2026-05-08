import React, { useState, useEffect } from "react";
import axios from "axios";
import { Settings, Plus } from "lucide-react";
import { API_BASE_URL } from "../constants";

const LeaveConfig = () => {
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [annualQuota, setAnnualQuota] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchLeaveTypes();
  }, []);

  const fetchLeaveTypes = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/hr/leave-types`);
      setLeaveTypes(res.data);
    } catch (error) {
      console.error("Failed to fetch leave types", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLeaveType = async (e) => {
    e.preventDefault();
    if (!name || !annualQuota) {
      return alert("Both Leave Type Name and Annual Quota are required!");
    }
    if (annualQuota < 1) {
      return alert("Annual Quota must be at least 1 day!");
    }
    setSubmitting(true);
    try {
      await axios.post(`${API_BASE_URL}/hr/leave-types`, {
        name,
        annualQuota: parseInt(annualQuota),
      });
      setShowModal(false);
      fetchLeaveTypes();
      setName("");
      setAnnualQuota("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create leave type");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-blue-900 rounded-lg mr-4">
              <Settings className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-100">
                Leave Configuration
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Manage leave types and annual quotas
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm hover:shadow-md"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Leave Type
          </button>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            Loading leave types...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Leave Type Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Annual Quota (Days)
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Created At
                  </th>
                </tr>
              </thead>
              <tbody className="bg-slate-800 divide-y divide-slate-700">
                {leaveTypes.length === 0 ? (
                  <tr>
                    <td
                      colSpan="3"
                      className="px-6 py-8 text-center text-sm text-gray-400"
                    >
                      <Settings className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                      No leave types configured.
                    </td>
                  </tr>
                ) : (
                  leaveTypes.map((lt) => (
                    <tr
                      key={lt.id}
                      className="hover:bg-slate-700 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                        {lt.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {lt.annualQuota}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {new Date(lt.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Leave Type Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            >
              <div className="absolute inset-0"></div>
            </div>
            <div className="relative z-10 inline-block align-bottom bg-slate-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-slate-700">
              <form onSubmit={handleCreateLeaveType}>
                <div className="bg-slate-800 px-6 pt-6 pb-4 sm:p-8 sm:pb-4">
                  <div className="flex items-center mb-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center">
                      <Plus className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="ml-3 text-xl font-bold text-gray-100">
                      Add New Leave Type
                    </h3>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-100 mb-2">
                        Leave Type Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Casual, Sick, Annual"
                        className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-100 mb-2">
                        Annual Quota (Days){" "}
                        <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                        value={annualQuota}
                        onChange={(e) => setAnnualQuota(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="bg-slate-700 px-6 py-4 sm:px-8 sm:flex sm:flex-row-reverse gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex justify-center items-center rounded-lg border border-transparent shadow-sm px-6 py-3 bg-blue-600 text-base font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      "Save Leave Type"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-full inline-flex justify-center rounded-lg border border-slate-600 shadow-sm px-6 py-3 bg-slate-700 text-base font-semibold text-gray-100 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:w-auto transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveConfig;
