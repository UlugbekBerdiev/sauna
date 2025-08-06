import React from 'react'
import aboutSauna from '../assets/mw16_2-1.png'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">About Our Sauna</h2>
          <p className="about-description">
            Our sauna facility combines traditional Finnish sauna techniques with modern amenities 
            to provide you with the ultimate relaxation experience. Built with premium materials 
            and designed for your comfort, our sauna offers the perfect environment for wellness 
            and rejuvenation.
          </p>
          <div className="about-stats">
            <div className="stat">
              <h3>90°C</h3>
              <p>Optimal Temperature</p>
            </div>
            <div className="stat">
              <h3>15min</h3>
              <p>Recommended Session</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Natural Materials</p>
            </div>
          </div>
        </div>
        <div className="about-image">
          <img 
            src={aboutSauna} 
            alt="Sauna facility interior" 
            className="about-img"
          />
          <div className="about-overlay">
            <div className="about-badge">
              <span>🌿</span>
              <p>Natural Materials</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About 