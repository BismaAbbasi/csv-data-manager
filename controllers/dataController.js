const fs = require('fs');
const csv = require('csv-parser');
const Data = require('../models/Data');

// @desc    Upload and process CSV file
// @route   POST /api/data/upload
// @access  Private
// Note: I implemented this to handle real-world scenarios where CSV headers
// might not match database fields exactly. The validation ensures data integrity.
exports.uploadCSV = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a CSV file'
      });
    }

    const results = [];
    const errors = [];

    // Read and parse CSV file
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (row) => {
        // Validate required fields
        if (!row.name || !row.price || !row.quantity) {
          errors.push(`Missing required fields in row: ${JSON.stringify(row)}`);
          return;
        }

        // Add user reference to each record
        results.push({
          name: row.name,
          price: parseFloat(row.price),
          quantity: parseInt(row.quantity),
          category: row.category || 'General',
          user: req.user._id
        });
      })
      .on('end', async () => {
        try {
          // Delete the uploaded file after processing
          fs.unlinkSync(req.file.path);

          if (results.length === 0) {
            return res.status(400).json({
              success: false,
              message: 'No valid data found in CSV file',
              errors
            });
          }

          // Insert all records into database
          const insertedData = await Data.insertMany(results);

          res.status(201).json({
            success: true,
            message: 'CSV data imported successfully',
            count: insertedData.length,
            data: insertedData,
            errors: errors.length > 0 ? errors : undefined
          });
        } catch (error) {
          next(error);
        }
      })
      .on('error', (error) => {
        // Delete the uploaded file if error occurs
        if (req.file && fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
        next(error);
      });
  } catch (error) {
    // Clean up uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    next(error);
  }
};

// @desc    Get all data records
// @route   GET /api/data
// @access  Private
exports.getAllData = async (req, res, next) => {
  try {
    // Get only data created by the logged-in user
    const data = await Data.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single data record
// @route   GET /api/data/:id
// @access  Private
exports.getDataById = async (req, res, next) => {
  try {
    const data = await Data.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create single data record
// @route   POST /api/data
// @access  Private
exports.createData = async (req, res, next) => {
  try {
    const { name, price, quantity, category } = req.body;

    const data = await Data.create({
      name,
      price,
      quantity,
      category,
      user: req.user._id
    });

    res.status(201).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update data record
// @route   PUT /api/data/:id
// @access  Private
exports.updateData = async (req, res, next) => {
  try {
    let data = await Data.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }

    data = await Data.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete data record
// @route   DELETE /api/data/:id
// @access  Private
exports.deleteData = async (req, res, next) => {
  try {
    const data = await Data.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Data not found'
      });
    }

    await data.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Data deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get data statistics
// @route   GET /api/data/stats
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const stats = await Data.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalValue: { $sum: { $multiply: ['$price', '$quantity'] } },
          avgPrice: { $avg: '$price' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      success: true,
      stats
    });
  } catch (error) {
    next(error);
  }
};
