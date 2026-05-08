import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Calendar, CheckCircle, XCircle } from "lucide-react";
import { API_BASE_URL, LEAVE_STATUS, LEAVE_ACTIONS, USER_ROLES } from "../constants";
import { AuthContext } from "../context/AuthContext";

const LeaveApprovals = () => {
  const { user } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [remarkModal, setRemarkModal] = useState({
    show: false,
    leaveId: null,
    action: null,
  });
  const [remark, setRemark] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchTeamLeaves();
  }, []);

  const fetchTeamLeaves = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/leaves/team`);
      setLeaves(res.data);
    } catch (error) {
      console.error("Failed to fetch team leaves", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await axios.put(
        `${API_BASE_URL}/leaves/${remarkModal.leaveId}/${remarkModal.action}`,
        {
          managerRemark: remark,
        },
      );
      setRemarkModal({ show: false, leaveId: null, action: null });
      setRemark("");
      fetchTeamLeaves();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          `Failed to ${remarkModal.action} leave`,
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
        <div className="flex items-center">
          <div className="p-2 bg-blue-900 rounded-lg mr-4">
            <Calendar className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-100">
              {user?.role === USER_ROLES.HR ? "Organization Leaves" : "Leave Approvals"}
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              {user?.role === USER_ROLES.HR 
                ? "View all employee leave requests across the organization" 
                : "Review and approve team leave requests"}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
        <div className="p-0">
          {loading ? (
            <div className="p-8 text-center text-gray-400">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              Loading leave requests...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-700">
                <thead className="bg-slate-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-slate-800 divide-y divide-slate-700">
                  {leaves.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-8 text-center text-sm text-gray-400"
                      >
                        <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                        No leave requests found.
                      </td>
                    </tr>
                  ) : (
                    leaves.map((leave) => (
                      <tr
                        key={leave.id}
                        className="hover:bg-slate-700 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                          {leave.employee?.username}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          {leave.LeaveType?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          {new Date(leave.startDate).toLocaleDateString()} -{" "}
                          {new Date(leave.endDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300 max-w-xs truncate">
                          {leave.reason}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                              leave.status === LEAVE_STATUS.APPROVED
                                ? "bg-green-900 text-green-300"
                                : leave.status === LEAVE_STATUS.REJECTED
                                  ? "bg-red-900 text-red-300"
                                  : "bg-yellow-900 text-yellow-300"
                            }`}
                          >
                            {leave.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                          {leave.status === LEAVE_STATUS.PENDING ? (
                            user?.role === USER_ROLES.HR ? (
                              <span className="text-gray-500 italic">Awaiting Manager</span>
                            ) : (
                              <div className="flex justify-center space-x-3">
                                <button
                                  onClick={() =>
                                    setRemarkModal({
                                      show: true,
                                      leaveId: leave.id,
                                      action: LEAVE_ACTIONS.APPROVE,
                                    })
                                  }
                                  className="text-green-400 hover:text-green-300 transition-colors p-1 rounded hover:bg-green-900"
                                  title="Approve"
                                >
                                  <CheckCircle className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() =>
                                    setRemarkModal({
                                      show: true,
                                      leaveId: leave.id,
                                      action: LEAVE_ACTIONS.REJECT,
                                    })
                                  }
                                  className="text-red-400 hover:text-red-300 transition-colors p-1 rounded hover:bg-red-900"
                                  title="Reject"
                                >
                                  <XCircle className="w-5 h-5" />
                                </button>
                              </div>
                            )
                          ) : (
                            <span className="text-gray-400">Processed</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Remark Modal */}
      {remarkModal.show && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-slate-950/50 backdrop-blur-sm"
              onClick={() =>
                setRemarkModal({ show: false, leaveId: null, action: null })
              }
            >
              <div className="absolute inset-0"></div>
            </div>
            <div className="relative z-10 inline-block align-bottom bg-slate-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-slate-700">
              <form onSubmit={handleAction}>
                <div className="bg-slate-800 px-6 pt-6 pb-4 sm:p-8 sm:pb-4">
                  <div className="flex items-center mb-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center">
                      {remarkModal.action === LEAVE_ACTIONS.APPROVE ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <h3 className="ml-3 text-xl font-bold text-gray-100 capitalize">
                      {remarkModal.action} Leave Request
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 mb-6">
                    Please provide a remark for this action. This is mandatory.
                  </p>
                  <div>
                    <label className="block text-sm font-semibold text-gray-100 mb-2">
                      Manager Remark <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows="4"
                      className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500 resize-none"
                      placeholder="Enter your remark..."
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="bg-slate-700 px-6 py-4 sm:px-8 sm:flex sm:flex-row-reverse gap-3">
                  <button
                    type="submit"
                    disabled={actionLoading || !remark.trim()}
                    className={`w-full inline-flex justify-center items-center rounded-lg border border-transparent shadow-sm px-6 py-3 text-base font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:w-auto ${
                      remarkModal.action === LEAVE_ACTIONS.APPROVE
                        ? "bg-green-600 hover:bg-green-700 focus:ring-green-500 disabled:bg-green-400"
                        : "bg-red-600 hover:bg-red-700 focus:ring-red-500 disabled:bg-red-400"
                    } disabled:opacity-50 disabled:cursor-not-allowed transition-all`}
                  >
                    {actionLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      "Confirm Action"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRemarkModal({
                        show: false,
                        leaveId: null,
                        action: null,
                      })
                    }
                    className="w-full inline-flex justify-center rounded-lg border border-slate-600 shadow-sm px-6 py-3 bg-slate-600 text-base font-semibold text-gray-100 hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:w-auto transition-all"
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

export default LeaveApprovals;
