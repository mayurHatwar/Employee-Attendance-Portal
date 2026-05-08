const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');
const { verifyToken, isRole } = require('../middlewares/auth');

router.use(verifyToken);

router.get('/types', leaveController.getLeaveTypes);
router.post('/apply', leaveController.applyLeave);
router.get('/me', leaveController.getMyLeaves);
router.get('/team', isRole(['Manager', 'HR']), leaveController.getTeamLeaves);
router.put('/:id/approve', isRole(['Manager']), leaveController.approveLeave);
router.put('/:id/reject', isRole(['Manager']), leaveController.rejectLeave);

module.exports = router;
