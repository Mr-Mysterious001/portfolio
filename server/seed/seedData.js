import dotenv from 'dotenv';
dotenv.config();

import sequelize from '../config/db.js';
import bcrypt from 'bcryptjs';
import { User, Profile, Skill, Project, Education, Experience, Achievement } from '../models/index.js';

const seedData = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // Sync all models (force: true drops existing tables)
    await sequelize.sync({ force: true });
    console.log('✅ Tables created');

    // --- Admin User ---
    const hashedPassword = await bcrypt.hash('admin123', 12);
    await User.create({
      username: 'admin',
      email: 'admin@akshaychandra.dev',
      password: hashedPassword,
      role: 'admin',
    });
    console.log('✅ Admin user created (email: admin@akshaychandra.dev, pass: admin123)');

    // --- Profile ---
    await Profile.create({
      name: 'Akshay Chandra',
      title: 'Machine Learning & Data Science Engineer',
      subtitle: 'Building intelligent systems with data-driven insights',
      bio: 'Aspiring Machine Learning and Data Science professional with a strong foundation in Python, SQL, and core ML concepts including regression, classification, and model evaluation. Experienced in building end-to-end data pipelines, performing exploratory data analysis, and developing predictive models. Passionate about leveraging AI and data to solve real-world problems with a focus on clean code and scalable solutions.',
      summary: 'B.Tech CSE student at Netaji Subhash Engineering College with hands-on experience in ML/DS projects, NLP, RAG pipelines, and open-source contributions. Vice-President of GNX Linux User Group and AI/ML Core Member at GDG On Campus NSEC.',
      location: 'Jamshedpur, Jharkhand, India',
      email: 'akshay@example.com',
      phone: '+91-XXXXXXXXXX',
      linkedin: 'https://linkedin.com/in/akshaychandra',
      github: 'https://github.com/akshaychandra',
      resume_url: '/resume.pdf',
      avatar_url: '/uploads/avatar-placeholder.png',
    });
    console.log('✅ Profile seeded');

    // --- Skills ---
    const skills = [
      // Languages
      { category: 'Languages', name: 'Python', icon: 'python', proficiency: 90, sort_order: 1 },
      { category: 'Languages', name: 'SQL', icon: 'database', proficiency: 85, sort_order: 2 },
      { category: 'Languages', name: 'Java', icon: 'java', proficiency: 70, sort_order: 3 },
      // ML/DS
      { category: 'ML/DS', name: 'Regression', icon: 'chart-line', proficiency: 88, sort_order: 1 },
      { category: 'ML/DS', name: 'Classification', icon: 'sitemap', proficiency: 85, sort_order: 2 },
      { category: 'ML/DS', name: 'Random Forest', icon: 'tree', proficiency: 82, sort_order: 3 },
      { category: 'ML/DS', name: 'Gradient Boosting', icon: 'rocket', proficiency: 80, sort_order: 4 },
      { category: 'ML/DS', name: 'Feature Engineering', icon: 'cogs', proficiency: 85, sort_order: 5 },
      { category: 'ML/DS', name: 'Model Evaluation', icon: 'check-circle', proficiency: 88, sort_order: 6 },
      { category: 'ML/DS', name: 'EDA', icon: 'search', proficiency: 90, sort_order: 7 },
      // NLP/GenAI
      { category: 'NLP/GenAI', name: 'RAG Pipelines', icon: 'brain', proficiency: 78, sort_order: 1 },
      { category: 'NLP/GenAI', name: 'Embeddings', icon: 'vector-square', proficiency: 75, sort_order: 2 },
      { category: 'NLP/GenAI', name: 'Semantic Search', icon: 'search-plus', proficiency: 76, sort_order: 3 },
      // Libraries
      { category: 'Libraries', name: 'NumPy', icon: 'numpy', proficiency: 90, sort_order: 1 },
      { category: 'Libraries', name: 'pandas', icon: 'pandas', proficiency: 92, sort_order: 2 },
      { category: 'Libraries', name: 'scikit-learn', icon: 'sklearn', proficiency: 88, sort_order: 3 },
      { category: 'Libraries', name: 'Matplotlib', icon: 'chart-bar', proficiency: 85, sort_order: 4 },
      { category: 'Libraries', name: 'Plotly', icon: 'chart-area', proficiency: 80, sort_order: 5 },
      // Tools
      { category: 'Tools', name: 'Git', icon: 'git-alt', proficiency: 88, sort_order: 1 },
      { category: 'Tools', name: 'Linux', icon: 'linux', proficiency: 85, sort_order: 2 },
      { category: 'Tools', name: 'Jupyter', icon: 'jupyter', proficiency: 90, sort_order: 3 },
      { category: 'Tools', name: 'Google Colab', icon: 'google', proficiency: 88, sort_order: 4 },
      { category: 'Tools', name: 'Streamlit', icon: 'streamlit', proficiency: 82, sort_order: 5 },
    ];
    await Skill.bulkCreate(skills);
    console.log('✅ Skills seeded');

    // --- Projects ---
    const projects = [
      {
        title: 'RAG-Based Video Search System',
        description: 'A natural language video search system that enables semantic querying over video content using Retrieval-Augmented Generation. The system segments video transcripts, generates embeddings, and stores them in a vector database for fast, accurate retrieval.',
        tech_stack: ['Python', 'RAG', 'Vector DB', 'Embeddings', 'Streamlit', 'NLP'],
        features: [
          'Natural language video search',
          'Automatic transcript segmentation',
          'Vector database with semantic embeddings',
          'Interactive Streamlit UI',
          'Real-time query processing',
        ],
        metrics: null,
        github_url: 'https://github.com/akshaychandra',
        live_url: null,
        image_url: null,
        status: 'ongoing',
        sort_order: 1,
      },
      {
        title: 'TB Burden Dashboard',
        description: 'Comprehensive exploratory data analysis and visualization dashboard for global tuberculosis burden data. Features correlation mapping, multi-year comparison, and interactive charts deployed via Streamlit.',
        tech_stack: ['Python', 'pandas', 'Plotly', 'Streamlit', 'EDA'],
        features: [
          'Exploratory data analysis & visualization',
          'Correlation mapping between variables',
          'Multi-year comparison charts',
          'Interactive Streamlit deployment',
          'Statistical insights and trends',
        ],
        metrics: null,
        github_url: 'https://github.com/akshaychandra',
        live_url: null,
        image_url: null,
        status: 'completed',
        sort_order: 2,
      },
      {
        title: 'California Housing Price Prediction',
        description: 'End-to-end machine learning project predicting California housing prices using regression models with feature scaling, cross-validation, and hyperparameter tuning for optimal performance.',
        tech_stack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib'],
        features: [
          'Multiple regression models comparison',
          'Feature scaling & preprocessing',
          'Cross-validation pipeline',
          'RandomForest optimization',
          'Comprehensive model evaluation',
        ],
        metrics: 'RMSE: 53,827.88',
        github_url: 'https://github.com/akshaychandra',
        live_url: null,
        image_url: null,
        status: 'completed',
        sort_order: 3,
      },
      {
        title: 'Open Source Contributions',
        description: 'Active contributor to open-source projects during Hacktoberfest 2024 & 2025. Contributed to repositories including You-Dont-Need-JavaScript and SwapReads with UI/UX improvements and documentation enhancements.',
        tech_stack: ['JavaScript', 'HTML', 'CSS', 'Markdown', 'Git'],
        features: [
          'Hacktoberfest 2024 & 2025 participation',
          'You-Dont-Need-JavaScript contributions',
          'SwapReads repository improvements',
          'UI/UX enhancements',
          'Documentation improvements',
        ],
        metrics: null,
        github_url: 'https://github.com/akshaychandra',
        live_url: null,
        image_url: null,
        status: 'completed',
        sort_order: 4,
      },
    ];
    await Project.bulkCreate(projects);
    console.log('✅ Projects seeded');

    // --- Education ---
    const education = [
      {
        institution: 'Netaji Subhash Engineering College',
        degree: 'B.Tech',
        field: 'Computer Science & Engineering',
        grade: 'CGPA: 8/10',
        start_year: '2023',
        end_year: 'Present',
        sort_order: 1,
      },
      {
        institution: 'Rajendra Vidyalaya',
        degree: 'Class XII',
        field: 'Science',
        grade: '90%',
        start_year: '2021',
        end_year: '2023',
        sort_order: 2,
      },
      {
        institution: 'Rajendra Vidyalaya',
        degree: 'Class X',
        field: 'General',
        grade: '96.4%',
        start_year: '2019',
        end_year: '2021',
        sort_order: 3,
      },
    ];
    await Education.bulkCreate(education);
    console.log('✅ Education seeded');

    // --- Experience ---
    const experience = [
      {
        title: 'Vice-President',
        organization: 'GNX (Linux User Group)',
        description: 'Leading the GNU/Linux user group at NSEC, promoting open-source culture and technical excellence among students.',
        highlights: [
          'Led student initiatives and technical events',
          'Organized workshops on Linux, Git, and open-source tools',
          'Managed cross-functional teams',
          'Promoted open-source contribution culture',
        ],
        start_date: '2024',
        end_date: 'Present',
        sort_order: 1,
      },
      {
        title: 'AI/ML Core Member',
        organization: 'GDG On Campus NSEC',
        description: 'Core team member of Google Developer Groups on campus, focusing on AI/ML projects, workshops, and collaborative learning.',
        highlights: [
          'Developed AI/ML projects for campus initiatives',
          'Conducted workshops on machine learning fundamentals',
          'Collaborated with peers on data science projects',
          'Organized tech talks and hands-on sessions',
        ],
        start_date: '2024',
        end_date: 'Present',
        sort_order: 2,
      },
    ];
    await Experience.bulkCreate(experience);
    console.log('✅ Experience seeded');

    // --- Achievements ---
    const achievements = [
      {
        title: 'Innovation Unplugged 2024',
        description: '1st Runner-Up at Innovation Unplugged 2024 hackathon, demonstrating innovative problem-solving and technical skills.',
        type: 'hackathon',
        issuer: 'Innovation Unplugged',
        date: '2024',
        link: null,
        sort_order: 1,
      },
      {
        title: 'Smart India Hackathon 2024',
        description: 'Achieved Top 50 position in the prestigious Smart India Hackathon 2024, competing against thousands of teams nationally.',
        type: 'hackathon',
        issuer: 'Government of India',
        date: '2024',
        link: null,
        sort_order: 2,
      },
      {
        title: 'Google AI Essentials',
        description: 'Completed Google AI Essentials certification covering fundamental AI concepts, machine learning principles, and practical applications.',
        type: 'certification',
        issuer: 'Google',
        date: '2024',
        link: null,
        sort_order: 3,
      },
      {
        title: 'Crash Course on Python',
        description: 'Completed comprehensive Python programming course covering advanced concepts, data structures, and algorithmic problem solving.',
        type: 'certification',
        issuer: 'Google / Coursera',
        date: '2024',
        link: null,
        sort_order: 4,
      },
      {
        title: 'Communication in the 21st Century Workplace',
        description: 'Professional development certification focused on effective communication strategies in modern workplace environments.',
        type: 'certification',
        issuer: 'Coursera',
        date: '2024',
        link: null,
        sort_order: 5,
      },
    ];
    await Achievement.bulkCreate(achievements);
    console.log('✅ Achievements seeded');

    console.log('\n🎉 All data seeded successfully!');
    console.log('Admin login: admin@akshaychandra.dev / admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
