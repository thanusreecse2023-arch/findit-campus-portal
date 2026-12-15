const Report = require("../models/Report");

// GET /api/reports
// Admin: view all reports
exports.getReports = async (req, res, next) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (error) {
    next(error);
  }
};

// GET /api/reports/public
// Public: show only admin-approved reports.
// Student contact details are deliberately not included.
exports.getPublicReports = async (req, res, next) => {
  try {
    const reports = await Report.find({
      status: "In Progress",
    })
      .select("itemName category location date description status createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (error) {
    next(error);
  }
};

// POST /api/reports
// Students can submit lost-item reports
exports.createReport = async (req, res, next) => {
  try {
    if (!req.body.itemName || !req.body.itemName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Lost item name is required",
      });
    }

    const report = await Report.create({
      ...req.body,
      itemName: req.body.itemName.trim(),
      status: "New",
    });

    res.status(201).json({
      success: true,
      message: "Lost-item report submitted successfully",
      report,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/reports/:id
// Admin: update report status
exports.updateReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Report updated successfully",
      report,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/reports/:id
// Admin: delete report
exports.deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};