import { motion } from 'framer-motion';
import { Briefcase, FileText, BarChart, BookOpen, Monitor } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: 'Virtual Assistance',
    icon: <Monitor size={24} />,
    description: 'Comprehensive administrative and technical support. From managing digital workspaces to optimizing workflows, I help streamline operations so you can focus on core objectives. Choose me for my extreme attention to detail and adaptability to new tools.'
  },
  {
    title: 'Project Management Support',
    icon: <Briefcase size={24} />,
    description: 'Assisting in the coordination of technical and academic projects. I provide structured planning, tracking (via Trello/Notion), and team communication support to ensure deadlines are met without compromising quality.'
  },
  {
    title: 'Research',
    icon: <BookOpen size={24} />,
    description: 'Deep-dive analytical research on emerging technologies, market trends, and academic topics. I deliver synthesized, actionable insights backed by data, perfect for data-driven decision-making.'
  },
  {
    title: 'Technical & Professional Writing',
    icon: <FileText size={24} />,
    description: 'Translating complex technical concepts into clear, engaging documentation and reports. I ensure your ideas are communicated professionally, making them accessible to both technical and non-technical stakeholders.'
  },
  {
    title: 'AI-Powered Productivity',
    icon: <BarChart size={24} />,
    description: 'Leveraging Generative AI and prompt engineering to automate repetitive tasks, draft content, and accelerate development cycles. I help individuals and teams unlock massive efficiency gains.'
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Professional <span className="text-gradient">Services</span></h2>
          <p className="section-subtitle">Dedicated, detail-oriented support for your next big project.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card glass"
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
