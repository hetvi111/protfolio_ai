const dataService = require('../services/dataService');
const { getDBStatus } = require('../config/db');

// @desc    Get complete portfolio payload (Profile, Projects, Skills, Education, DB status)
// @route   GET /api/portfolio
exports.getPortfolioData = async (req, res) => {
  try {
    const [profile, projects, skills, education] = await Promise.all([
      dataService.getProfile(),
      dataService.getProjects(),
      dataService.getSkills(),
      dataService.getEducation()
    ]);

    res.status(200).json({
      success: true,
      dbStatus: getDBStatus(),
      data: {
        profile,
        projects,
        skills,
        education
      }
    });
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving portfolio data',
      error: error.message
    });
  }
};

// @desc    Get profile
// @route   GET /api/profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await dataService.getProfile();
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all projects
// @route   GET /api/projects
exports.getProjects = async (req, res) => {
  try {
    const { category } = req.query;
    const projects = await dataService.getProjects({ category });
    res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get skills
// @route   GET /api/skills
exports.getSkills = async (req, res) => {
  try {
    const skills = await dataService.getSkills();
    res.status(200).json({ success: true, count: skills.length, data: skills });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get education
// @route   GET /api/education
exports.getEducation = async (req, res) => {
  try {
    const education = await dataService.getEducation();
    res.status(200).json({ success: true, count: education.length, data: education });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
