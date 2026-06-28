import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>
          <p className="section-subtitle">Have a project in mind, an internship opportunity, or just want to say hi?</p>
        </div>

        <div className="contact-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="contact-info glass"
          >
            <h3>Contact Information</h3>
            <p>I'm currently looking for new opportunities and my inbox is always open.</p>
            
            <div className="info-item">
              <div className="info-icon"><Mail size={20} /></div>
              <div>
                <h4>Email</h4>
                <span>nanaberg0@gmail.com</span><br/>
                <span>nanaberg0@icloud.com</span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon"><MapPin size={20} /></div>
              <div>
                <h4>WhatsApp</h4>
                <span>0277976958</span>
              </div>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="contact-form glass"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Your message here..." required></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Send Message <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
