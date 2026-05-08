const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { verifyToken, isRole } = require('../middlewares/auth');

router.use(verifyToken);

router.post('/check-in', attendanceController.checkIn);
router.post('/check-out', attendanceController.checkOut);
router.get('/me', attendanceController.getMyAttendance);
router.get('/team', isRole(['Manager', 'HR']), attendanceController.getTeamAttendance);

module.exports = router;
