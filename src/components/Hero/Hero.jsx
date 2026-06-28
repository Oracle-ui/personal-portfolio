import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import festusProfile from '../../assets/festus_profile.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">Aspiring AI Engineer</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-title"
          >
            Hi, I'm Festus Nana Akomanyi <br/>
            Building the future with <span className="text-gradient">AI & Tech</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-subtitle"
          >
            Computer Science and Engineering student at University of Mines and Technology. 
            Passionate about AI, Networking, Project Management, and creating intelligent solutions.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-ctas"
          >
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" className="btn btn-secondary">
              Download CV <Download size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hero-socials"
          >
            <a href="https://www.linkedin.com/in/festus-nana-akomanyi-b76617391" target="_blank" rel="noreferrer" className="social-icon">IN</a>
            <a href="https://x.com/naf_orle" target="_blank" rel="noreferrer" className="social-icon">X</a>
            <a href="https://www.instagram.com/naf_orle" target="_blank" rel="noreferrer" className="social-icon">IG</a>
            <a href="mailto:nanaberg0@gmail.com" className="social-icon">@</a>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hero-image-container"
        >
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
              <img src={festusProfile} alt="Festus Nana Akomanyi" className="profile-img" />
            </div>
            <div className="floating-badge badge-1 glass">
              <span className="dot emerald"></span> AI Researcher
            </div>
            <div className="floating-badge badge-2 glass">
              <span className="dot cyan"></span> Tech Enthusiast
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
