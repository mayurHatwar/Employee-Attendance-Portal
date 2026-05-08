const sequelize = require('../config/database');
const User = require('./User');
const LeaveType = require('./LeaveType');
const LeaveBalance = require('./LeaveBalance');
const Attendance = require('./Attendance');
const LeaveRequest = require('./LeaveRequest');

// User Relationships
User.belongsTo(User, { as: 'Manager', foreignKey: 'managerId' });
User.hasMany(User, { as: 'Subordinates', foreignKey: 'managerId' });

// Attendance Relationships
Attendance.belongsTo(User, { foreignKey: 'userId', as: 'employee' });
User.hasMany(Attendance, { foreignKey: 'userId' });

// LeaveBalance Relationships
LeaveBalance.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(LeaveBalance, { foreignKey: 'userId' });
LeaveBalance.belongsTo(LeaveType, { foreignKey: 'leaveTypeId' });
LeaveType.hasMany(LeaveBalance, { foreignKey: 'leaveTypeId' });

// LeaveRequest Relationships
LeaveRequest.belongsTo(User, { foreignKey: 'userId', as: 'employee' });
User.hasMany(LeaveRequest, { foreignKey: 'userId' });
LeaveRequest.belongsTo(LeaveType, { foreignKey: 'leaveTypeId' });
LeaveType.hasMany(LeaveRequest, { foreignKey: 'leaveTypeId' });
LeaveRequest.belongsTo(User, { as: 'Approver', foreignKey: 'managerId' });

module.exports = {
  sequelize,
  User,
  LeaveType,
  LeaveBalance,
  Attendance,
  LeaveRequest,
};
