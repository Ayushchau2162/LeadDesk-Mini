const express = require('express');
const router = express.Router();
const {
  createLead,
  getLeads,
  getLeadById,
  updateLeadStatus,
  deleteLead,
  getStats
} = require('../controllers/leadController');
const { protect, admin } = require('../middleware/authMiddleware');
const { validateLead } = require('../validators/leadValidator');

// Public route
router.post('/', validateLead, createLead);

// Protected Admin routes
router.get('/', protect, admin, getLeads);
router.get('/stats', protect, admin, getStats);
router.get('/:id', protect, admin, getLeadById);
router.put('/:id/status', protect, admin, updateLeadStatus);
router.delete('/:id', protect, admin, deleteLead);

module.exports = router;
