import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'Reminder App',
    category: 'Productivity',
    description: 'An intelligent reminder application built with Flutter and Python. Features an integrated backend for scheduling tasks.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
    technologies: ['Flutter', 'FastAPI', 'Python'],
    github: '#',
    live: '/Reminder-App.zip',
    problem: 'Missed tasks due to bad timing.',
  },
  {
    id: 2,
    title: 'Grant Tracking Tool',
    category: 'Management',
    description: 'A platform helping researchers track grant applications, deadlines, and requirements efficiently.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    technologies: ['Next.js', 'PostgreSQL'],
    github: '#',
    live: '#',
    problem: 'Scattered grant documentation.',
  },
  {
    id: 3,
    title: 'AI Salary Predictor',
    category: 'Machine Learning',
    description: 'A web app that predicts tech salaries based on experience, location, and skills using a regression model.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    technologies: ['Python', 'FastAPI', 'Scikit-Learn'],
    github: '#',
    live: '#',
    problem: 'Lack of data-driven negotiation.',
  },
  {
    id: 4,
    title: 'Job Insight Platform',
    category: 'Data Analytics',
    description: 'A dashboard analyzing tech job market trends, remote work statistics, and in-demand skills.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    technologies: ['Vue.js', 'Pandas'],
    github: '#',
    live: '#',
    problem: 'Unclear macro job market trends.',
  }
];

const categories = ['All', 'Machine Learning', 'Productivity', 'Data Analytics', 'Management'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projectsData.filter(project => {
    const matchesFilter = filter === 'All' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Selected Works</h2>
          <p className="section-subtitle">A collection of problems I've solved through code.</p>
        </div>

        <div className="projects-controls">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by name or tech..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-buttons">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="bento-grid">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bento-card"
              >
                <div className="bento-image-wrapper">
                  <img src={project.image} alt={project.title} className="bento-image" />
                  <div className="bento-overlay">
                    <a href={project.live} className="bento-link-btn" download={project.live.includes('.zip')}>
                      View Project <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>
                
                <div className="bento-content">
                  <div className="bento-header">
                    <span className="bento-category">{project.category}</span>
                    <a href={project.github} className="bento-github">GitHub</a>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="bento-description">{project.description}</p>
                  
                  <div className="bento-tech">
                    {project.technologies.map(tech => (
                      <span key={tech} className="bento-tech-pill">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="no-results">
            <p>No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
