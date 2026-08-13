const fs = require('fs');
const path = require('path');
const { getDBStatus } = require('../config/db');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Education = require('../models/Education');
const Message = require('../models/Message');
const { profileData, projectsData, skillsData, educationData } = require('../data/seedData');

const LOCAL_DB_FILE = path.join(__dirname, '../data/local_db.json');

// Helper to initialize local DB file if needed
const getLocalData = () => {
  try {
    if (!fs.existsSync(LOCAL_DB_FILE)) {
      const initialData = {
        profile: profileData,
        projects: projectsData.map((p, idx) => ({ ...p, _id: `proj_${idx + 1}`, createdAt: new Date().toISOString() })),
        skills: skillsData.map((s, idx) => ({ ...s, _id: `skill_${idx + 1}` })),
        education: educationData.map((e, idx) => ({ ...e, _id: `edu_${idx + 1}` })),
        messages: [
          {
            _id: 'msg_demo_1',
            name: 'Recruiter / Hiring Team',
            email: 'hiring@techcorp.example',
            subject: 'Excited about your Full Stack & AI Experience!',
            message: 'Hello Hetvi, we reviewed your portfolio and were very impressed with your Personal Finance Tracker (with Gemini API) and RAG architecture projects. Looking forward to discussing opportunities!',
            isRead: false,
            createdAt: new Date().toISOString()
          }
        ]
      };
      fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(initialData, null, 2));
      return initialData;
    }
    const data = JSON.parse(fs.readFileSync(LOCAL_DB_FILE, 'utf-8'));
    data.profile = profileData; // Ensure clean profile
    return data;
  } catch (err) {
    console.error('Error accessing local JSON store:', err);
    return {
      profile: profileData,
      projects: projectsData,
      skills: skillsData,
      education: educationData,
      messages: []
    };
  }
};

const saveLocalData = (data) => {
  try {
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error saving local JSON store:', err);
  }
};

// Seed MongoDB if empty upon connection
const seedMongoDBIfEmpty = async () => {
  try {
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      console.log('🌱 Seeding initial profile data to MongoDB...');
      await Profile.create(profileData);
    } else {
      // Update existing profile to ensure phone/address removed
      await Profile.updateMany({}, { $set: profileData, $unset: { phone: 1, location: 1 } });
    }
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log('🌱 Seeding project data to MongoDB...');
      await Project.insertMany(projectsData);
    }
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      console.log('🌱 Seeding skills data to MongoDB...');
      await Skill.insertMany(skillsData);
    }
    const eduCount = await Education.countDocuments();
    if (eduCount === 0) {
      console.log('🌱 Seeding education data to MongoDB...');
      await Education.insertMany(educationData);
    }
  } catch (err) {
    console.warn('MongoDB Seed check notice:', err.message);
  }
};

// Data service methods
const getProfile = async () => {
  if (getDBStatus().connected) {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(profileData);
    }
    return profile;
  }
  return getLocalData().profile;
};

const getProjects = async (filter = {}) => {
  if (getDBStatus().connected) {
    const query = {};
    if (filter.category && filter.category !== 'All') {
      query.category = filter.category;
    }
    return await Project.find(query).sort({ order: 1, createdAt: -1 });
  }
  let list = getLocalData().projects;
  if (filter.category && filter.category !== 'All') {
    list = list.filter(p => p.category === filter.category);
  }
  return list;
};

const getSkills = async () => {
  if (getDBStatus().connected) {
    return await Skill.find().sort({ order: 1 });
  }
  return getLocalData().skills;
};

const getEducation = async () => {
  if (getDBStatus().connected) {
    return await Education.find().sort({ order: 1 });
  }
  return getLocalData().education;
};

const saveMessage = async (msgData) => {
  if (getDBStatus().connected) {
    const newMsg = await Message.create(msgData);
    return newMsg;
  }
  const local = getLocalData();
  const created = {
    _id: `msg_${Date.now()}`,
    ...msgData,
    isRead: false,
    createdAt: new Date().toISOString()
  };
  local.messages = [created, ...(local.messages || [])];
  saveLocalData(local);
  return created;
};

const getMessages = async () => {
  if (getDBStatus().connected) {
    return await Message.find().sort({ createdAt: -1 });
  }
  return getLocalData().messages || [];
};

const deleteMessage = async (id) => {
  if (getDBStatus().connected) {
    return await Message.findByIdAndDelete(id);
  }
  const local = getLocalData();
  local.messages = (local.messages || []).filter(m => m._id !== id);
  saveLocalData(local);
  return true;
};

module.exports = {
  seedMongoDBIfEmpty,
  getProfile,
  getProjects,
  getSkills,
  getEducation,
  saveMessage,
  getMessages,
  deleteMessage
};
