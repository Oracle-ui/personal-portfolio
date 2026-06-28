import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="text-gradient">AI.</span>Engineer
            <p>Building the future with Artificial Intelligence and modern web technologies.</p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-socials">
            <h4>Connect</h4>
            <div className="social-icons">
              <a href="https://www.linkedin.com/in/festus-nana-akomanyi-b76617391" target="_blank" rel="noreferrer" className="social-icon">IN</a>
              <a href="https://x.com/naf_orle" target="_blank" rel="noreferrer" className="social-icon">X</a>
              <a href="https://www.instagram.com/naf_orle" target="_blank" rel="noreferrer" className="social-icon">IG</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Festus Nana Akomanyi. All rights reserved.</p>
          <a href="#home" className="back-to-top">Back to Top &uarr;</a>
        </div>
      </div>
    </footer>
  );
}
