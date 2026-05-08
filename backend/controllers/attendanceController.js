const { Attendance, User } = require('../models');
const { Op } = require('sequelize');

exports.checkIn = async (req, res) => {
  try {
    // HR is not allowed to check in/out
    if (req.user.role === 'HR') {
      return res.status(403).json({ message: 'HR is not permitted to check in/out' });
    }

    const today = new Date().toISOString().split('T')[0];
    
    // Check if already checked in today
    const existing = await Attendance.findOne({
      where: {
        userId: req.user.id,
        date: today
      }
    });

    if (existing) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const attendance = await Attendance.create({
      userId: req.user.id,
      date: today,
      checkInTime: new Date()
    });

    res.json({ message: 'Checked in successfully', attendance });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.checkOut = async (req, res) => {
  try {
    // HR is not allowed to check in/out
    if (req.user.role === 'HR') {
      return res.status(403).json({ message: 'HR is not permitted to check in/out' });
    }

    const today = new Date().toISOString().split('T')[0];
    
    const attendance = await Attendance.findOne({
      where: {
        userId: req.user.id,
        date: today
      }
    });

    if (!attendance) {
      return res.status(400).json({ message: 'You have not checked in today' });
    }

    if (attendance.checkOutTime) {
      return res.status(400).json({ message: 'Already checked out today' });
    }

    attendance.checkOutTime = new Date();
    await attendance.save();

    res.json({ message: 'Checked out successfully', attendance });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findAll({
      where: { userId: req.user.id },
      order: [['date', 'DESC']]
    });
    res.json(attendance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTeamAttendance = async (req, res) => {
  try {
    let users = [];
    
    if (req.user.role === 'Manager') {
      const subordinates = await User.findAll({ where: { managerId: req.user.id } });
      users = subordinates.map(u => u.id);
      users.push(req.user.id); // Manager can see their own
    } else if (req.user.role === 'HR') {
      const allUsers = await User.findAll();
      users = allUsers.map(u => u.id);
    } else {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const attendance = await Attendance.findAll({
      where: { userId: { [Op.in]: users } },
      include: [{ model: User, as: 'employee', attributes: ['id', 'username'] }],
      order: [['date', 'DESC']]
    });
    
    res.json(attendance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
