import './TechStack.css';

const techData = [
  'Artificial Intelligence', 'Machine Learning', 'Prompt Engineering', 'AI Research', 
  'Generative AI', 'Data Analysis', 'Python', 'HTML', 'CSS', 'JavaScript', 
  'FastAPI', 'Flutter', 'SQL', 'Git & GitHub', 'Project Management', 'Technical Writing',
  'Virtual Assistance'
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-padding tech-section">
      <div className="section-header">
        <h2 className="section-title">Technical & <span className="text-gradient">Professional Skills</span></h2>
        <p className="section-subtitle">Bridging the gap between AI concepts, software engineering, and productive project management.</p>
      </div>

      <div className="marquee-container">
        <div className="marquee-content">
          {/* First set */}
          {techData.map((tech, index) => (
            <div key={`${tech}-${index}-1`} className="tech-pill">
              {tech}
            </div>
          ))}
          {/* Duplicated for seamless loop */}
          {techData.map((tech, index) => (
            <div key={`${tech}-${index}-2`} className="tech-pill">
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
