import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { useMagnetic } from '../hooks/useMagnetic';
import './Contact.css';

const MagneticSubmitButton = ({ children, className }) => {
  const { ref, x, y } = useMagnetic(0.2);
  
  return (
    <motion.button
      ref={ref}
      type="submit"
      className={className}
      style={{ x, y }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-label">06 &mdash; CONTACT</div>
      
      <div className="contact-grid">
        <motion.div 
          className="contact-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="contact-heading">LET'S BUILD<br/> SOMETHING <span className="text-accent">GREAT.</span></h2>
          <p className="contact-subtext">
            Feel free to reach out for collaborations or just a friendly hello! I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>

          <div className="contact-info">
            <div className="contact-method">
              <div className="contact-icon"><FiMail /></div>
              <div>
                <p>Email</p>
                <a href="mailto:angelinhanna64@gmail.com" className="contact-link">angelinhanna64@gmail.com</a>
              </div>
            </div>
            
            <div className="contact-method">
              <div className="contact-icon"><FiPhone /></div>
              <div>
                <p>Phone</p>
                <a href="tel:+919207419864" className="contact-link">+91 9207419864</a>
              </div>
            </div>
            
            <div className="contact-method">
              <div className="contact-icon"><FiMapPin /></div>
              <div>
                <p>Location</p>
                <p className="contact-link">Kerala, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="contact-right"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required className="form-input" />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required className="form-input" />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required className="form-input"></textarea>
            </div>
            <MagneticSubmitButton className="btn-primary form-submit">
              Send Message <FiSend className="btn-icon" />
            </MagneticSubmitButton>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
