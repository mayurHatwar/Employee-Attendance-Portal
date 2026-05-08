const express = require('express');
const router = express.Router();
const hrController = require('../controllers/hrController');
const { verifyToken, isRole } = require('../middlewares/auth');

router.use(verifyToken);
router.use(isRole(['HR']));

router.post('/users', hrController.createUser);
router.get('/users', hrController.getUsers);
router.put('/users/:id/deactivate', hrController.deactivateUser);

router.post('/leave-types', hrController.createLeaveType);
router.get('/leave-types', hrController.getLeaveTypes);

module.exports = router;
