const { LeaveRequest, LeaveType, LeaveBalance, User } = require('../models');
const { Op } = require('sequelize');

exports.getLeaveTypes = async (req, res) => {
  try {
    const leaveTypes = await LeaveType.findAll();
    res.json(leaveTypes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.applyLeave = async (req, res) => {
  try {
    // HR is not allowed to apply for leave
    if (req.user.role === 'HR') {
      return res.status(403).json({ message: 'HR is not permitted to apply for leave' });
    }

    const { leaveTypeId, startDate, endDate, reason } = req.body;

    const leaveRequest = await LeaveRequest.create({
      userId: req.user.id,
      leaveTypeId,
      startDate,
      endDate,
      reason,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Leave applied successfully', leaveRequest });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.findAll({
      where: { userId: req.user.id },
      include: [
        { model: LeaveType, attributes: ['name'] },
        { model: User, as: 'Approver', attributes: ['username'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTeamLeaves = async (req, res) => {
  try {
    let whereClause = {};

    if (req.user.role === 'Manager') {
      const subordinates = await User.findAll({ where: { managerId: req.user.id } });
      const userIds = subordinates.map(u => u.id);
      whereClause = { userId: { [Op.in]: userIds } };
    } else if (req.user.role === 'HR') {
      // HR sees all leaves
      whereClause = {};
    } else {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const leaves = await LeaveRequest.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'employee', attributes: ['username'] },
        { model: LeaveType, attributes: ['name'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.approveLeave = async (req, res) => {
  try {
    // HR is not allowed to approve/reject leave
    if (req.user.role === 'HR') {
      return res.status(403).json({ message: 'HR is not permitted to approve/reject leaves' });
    }

    const { id } = req.params;
    const { managerRemark } = req.body;

    if (!managerRemark) {
      return res.status(400).json({ message: 'Remark is mandatory for approval' });
    }

    const leave = await LeaveRequest.findByPk(id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    if (leave.userId === req.user.id) {
      return res.status(400).json({ message: 'Cannot approve your own leave' });
    }

    leave.status = 'Approved';
    leave.managerRemark = managerRemark;
    leave.managerId = req.user.id;
    await leave.save();

    res.json({ message: 'Leave approved', leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.rejectLeave = async (req, res) => {
  try {
    // HR is not allowed to approve/reject leave
    if (req.user.role === 'HR') {
      return res.status(403).json({ message: 'HR is not permitted to approve/reject leaves' });
    }

    const { id } = req.params;
    const { managerRemark } = req.body;

    if (!managerRemark) {
      return res.status(400).json({ message: 'Remark is mandatory for rejection' });
    }

    const leave = await LeaveRequest.findByPk(id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    if (leave.userId === req.user.id) {
      return res.status(400).json({ message: 'Cannot reject your own leave' });
    }

    leave.status = 'Rejected';
    leave.managerRemark = managerRemark;
    leave.managerId = req.user.id;
    await leave.save();

    res.json({ message: 'Leave rejected', leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
