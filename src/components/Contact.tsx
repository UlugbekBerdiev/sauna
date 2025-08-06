import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Ready to experience the ultimate relaxation? Get in touch with us today.
        </p>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <h3>Location</h3>
                <p>123 Wellness Street<br />Relaxation City, RC 12345</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>info@sauna.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕒</span>
              <div>
                <h3>Hours</h3>
                <p>Mon-Sun: 9AM - 10PM</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <h3>Book Your Session</h3>
            <form>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Your Phone" />
              </div>
              <div className="form-group">
                <textarea placeholder="Message (optional)" rows={4}></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Book Now</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact 