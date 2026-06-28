import { motion } from 'framer-motion';
import './Timeline.css';

const experiences = [
  {
    year: 'Present',
    title: 'Independent AI Projects & Learning',
    description: 'Actively building practical AI and software projects. Gaining hands-on experience with Machine Learning models, API integrations, and Generative AI to solve real-world problems.'
  },
  {
    year: '2023 - Present',
    title: 'University Group Projects & Leadership',
    description: 'Collaborating with peers on complex software engineering assignments. Taking initiative in team management, delegating tasks, and ensuring robust technical delivery under tight academic deadlines.'
  },
  {
    year: '2023',
    title: 'Google AI Certifications',
    description: 'Completed comprehensive programs including "AI Fundamentals" and "AI for Research and Insight". Demonstrated a strong foundation in modern AI concepts and their practical applications in research.'
  },
  {
    year: '2022',
    title: 'Computer Science and Engineering Studies',
    description: 'Began formal education at the University of Mines and Technology. Consistently engaging in technical presentations, research assignments, and foundational programming courses.'
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="section-padding timeline-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Academic & <span className="text-gradient">Practical Experience</span></h2>
          <p className="section-subtitle">My journey of hands-on learning, leadership, and problem-solving through technology.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{exp.year}</span>
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
