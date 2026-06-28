import { motion } from 'framer-motion';
import { Target, Lightbulb, Rocket } from 'lucide-react';
import aboutImage from '../../assets/about_image.jpg';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
          <p className="section-subtitle">My story, mission, and what drives me forward.</p>
        </div>

        <div className="about-content">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="about-text glass"
          >
            <h3>My Journey</h3>
            <p>
              I am a Computer Science and Engineering student passionate about Artificial Intelligence, software development, automation, and emerging technologies. I find my true purpose in solving real-world problems through innovative technology.
            </p>
            <p>
              My philosophy is rooted in continuous learning, discipline, and personal growth. Whether it's completing Google AI certifications like AI Fundamentals and AI for Research and Insight, or actively building practical software projects, I am constantly pushing the boundaries of my knowledge.
            </p>
            <p>
              I am currently preparing for internships and collaborative opportunities where I can apply my skills, learn from industry experts, and contribute to meaningful projects in the world of Artificial Intelligence.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="about-image-wrapper"
          >
            <img src={aboutImage} alt="Festus Nana Akomanyi" className="about-image" />
          </motion.div>
        </div>

        <div className="about-cards">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="about-card glass"
          >
            <Target className="about-icon" />
            <h4>The Goal</h4>
            <p>To leverage AI and modern software engineering to build scalable solutions that make a tangible difference in people's lives.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="about-card glass"
          >
            <Lightbulb className="about-icon" />
            <h4>The Mindset</h4>
            <p>Driven by curiosity and discipline. I don't just learn syntax; I learn how to approach and dismantle complex problems systematically.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
