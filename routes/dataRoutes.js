const express = require('express');
const router = express.Router();
const {
  uploadCSV,
  getAllData,
  getDataById,
  createData,
  updateData,
  deleteData,
  getStats
} = require('../controllers/dataController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes are protected
router.use(protect);

// CSV upload route
router.post('/upload', upload.single('file'), uploadCSV);

// Statistics route
router.get('/stats', getStats);

// CRUD routes
router.route('/')
  .get(getAllData)
  .post(createData);

router.route('/:id')
  .get(getDataById)
  .put(updateData)
  .delete(deleteData);

module.exports = router;
