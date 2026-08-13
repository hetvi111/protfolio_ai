const { profileData, projectsData, skillsData, educationData } = require('../data/seedData');

// @desc    Interactive portfolio assistant for answering visitor questions
// @route   POST /api/ai-chat
exports.chatWithAssistant = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Please provide a query.' });
    }

    const q = query.toLowerCase().trim();
    let responseText = '';
    let suggestedLinks = [];

    if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('apps')) {
      responseText = `Hetvi has engineered 4 major full-stack and AI projects:\n\n` +
        `1. **Personal Finance Tracker**: Full-stack MERN app with Gemini API for automated spending recommendations, JWT auth, and interactive Recharts dashboards.\n` +
        `2. **InterviewVerse AI**: AI-powered mock interview & aptitude evaluation platform powered by Gemini API, FastAPI, and MongoDB.\n` +
        `3. **SRIMCA AI Assistant**: Campus assistant using Retrieval-Augmented Generation (RAG), vector search, and LLM response generation with Python, FastAPI, and MongoDB.\n` +
        `4. **Employee Management System**: Full-stack enterprise platform with role-based auth, attendance, leave, and salary management.`;
      suggestedLinks = [
        { label: 'View Projects Section', section: '#projects' },
        { label: 'GitHub Profile', url: 'https://github.com/hetvi111' }
      ];
    } else if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('mca') || q.includes('bca') || q.includes('cgpa')) {
      responseText = `Hetvi's Academic Background:\n\n` +
        `• **MCA (Master of Computer Applications)**: Shrimad Rajchandra Institute of Management & Computer Application (SRIMCA), UTU (Currently Pursuing).\n` +
        `• **BCA (Bachelor of Computer Applications)**: Smt. Z.S. Patel College of Computer Application (VNSGU) with an impressive **8.98 CGPA** (2023 - 2025).\n` +
        `• **HSC & SSC**: RamKrishna Vidhya Bhavan (GSEB) with distinction.`;
      suggestedLinks = [{ label: 'View Education Timeline', section: '#education' }];
    } else if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('react') || q.includes('mongo') || q.includes('node') || q.includes('python')) {
      responseText = `Hetvi's core technical toolkit covers modern Full-Stack & AI development:\n\n` +
        `• **Frontend**: React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, TypeScript (Basic)\n` +
        `• **Backend**: Node.js, Express.js, Python, FastAPI, PHP, REST APIs\n` +
        `• **Databases**: MongoDB, MySQL\n` +
        `• **AI & Architecture**: RAG Architecture, Vector Search, Gemini API, LLM Integration\n` +
        `• **Tools**: Git/GitHub, Postman, JWT Authentication`;
      suggestedLinks = [{ label: 'View Skills Matrix', section: '#skills' }];
    } else if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('message')) {
      responseText = `You can get in touch with Hetvi Malaviya directly:\n\n` +
        `• **Email**: malaviyahetvi027@gmail.com\n` +
        `• **LinkedIn**: linkedin.com/in/hetvi-malaviya-5a4\n` +
        `• **GitHub**: github.com/hetvi111\n\n` +
        `You can also leave a message directly in the contact form below!`;
      suggestedLinks = [{ label: 'Go to Contact Form', section: '#contact' }];
    } else if (q.includes('resume') || q.includes('cv') || q.includes('pdf')) {
      responseText = `You can view or download Hetvi's complete MCA resume PDF directly from this portfolio.`;
      suggestedLinks = [{ label: 'Download Mca_Hetvi.pdf', url: '/Mca_Hetvi.pdf' }];
    } else if (q.includes('rag') || q.includes('ai') || q.includes('gemini') || q.includes('vector')) {
      responseText = `Hetvi has hands-on practical experience in modern GenAI:\n\n` +
        `• **RAG Architecture & Vector Search**: Built the SRIMCA AI Assistant with semantic document retrieval.\n` +
        `• **Gemini API Integration**: Used in InterviewVerse AI for candidate answer scoring and Personal Finance Tracker for smart budget insights.\n` +
        `• **FastAPI & Python**: Microservices backend for high-throughput AI inferencing.`;
      suggestedLinks = [{ label: 'Explore AI Projects', section: '#projects' }];
    } else {
      responseText = `Hello! I am Hetvi's Portfolio AI Assistant. You can ask me about her Full Stack projects (MERN, FastAPI), AI & RAG implementations, BCA (8.98 CGPA) & MCA education at UTU, technical skills, or how to contact her.`;
      suggestedLinks = [
        { label: 'Explore Projects', section: '#projects' },
        { label: 'View Skills', section: '#skills' },
        { label: 'Get in Touch', section: '#contact' }
      ];
    }

    res.status(200).json({
      success: true,
      query,
      answer: responseText,
      suggestions: suggestedLinks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
