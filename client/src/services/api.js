const API_BASE = '/api';

export const portfolioAPI = {
  // Fetch all portfolio data (profile, projects, skills, education, DB status)
  async getPortfolioData() {
    try {
      const res = await fetch(`${API_BASE}/portfolio`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('Portfolio API fetch fallback:', err);
      return {
        success: true,
        dbStatus: { connected: false, mode: 'local_offline' },
        data: {
          profile: {
            name: "Hetvi Malaviya",
            title: "Full Stack Developer & AI Enthusiast",
            bio: "Motivated MCA student with a strong foundation in web development and database management. Skilled in HTML, CSS, JavaScript, PHP, MySQL, and MongoDB, with a growing focus on React.js development. Experienced in developing academic and personal projects, including web applications and AI-powered solutions.",
            email: "malaviyahetvi027@gmail.com",
            github: "https://github.com/hetvi111",
            linkedin: "https://www.linkedin.com/in/hetvi-malaviya-5a4",
            resumeUrl: "/Mca_Hetvi.pdf",
            stats: { projectsCount: 4, cgpa: "8.98", skillsCount: 14, experienceYears: "MCA Student" }
          },
          projects: [],
          skills: [],
          education: []
        }
      };
    }
  },

  // Submit contact message directly to MongoDB backend
  async submitContactMessage(messageData) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to submit contact message');
    return data;
  },

  // Get contact messages for admin drawer
  async getMessages() {
    const res = await fetch(`${API_BASE}/contact/messages`);
    if (!res.ok) throw new Error('Failed to fetch messages');
    return await res.json();
  },

  // Delete message
  async deleteMessage(id) {
    const res = await fetch(`${API_BASE}/contact/messages/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  },

  // Interactive AI Assistant Bot chat
  async chatWithAI(query) {
    const res = await fetch(`${API_BASE}/ai-chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });
    if (!res.ok) throw new Error('Failed to communicate with AI Assistant');
    return await res.json();
  }
};
