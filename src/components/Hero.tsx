import React from 'react'
import heroSauna from '../assets/mw20_1-1.png'
import headerBg from '../assets/mw20_3.png'
import './Hero.css'

const Hero = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Fallback to a placeholder if image fails to load
    e.currentTarget.style.display = 'none'
    const placeholder = e.currentTarget.parentElement?.querySelector('.hero-placeholder')
    if (placeholder) {
      (placeholder as HTMLElement).style.display = 'flex'
    }
  }

  return (
    <section id="home" className="hero" style={{
      backgroundImage: `linear-gradient(rgba(30, 60, 114, 0.8), rgba(42, 82, 152, 0.8)), url(${headerBg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Welcome to <span className="highlight">Sauna</span>
          </h1>
          <p className="hero-subtitle">
            Experience the ultimate relaxation and wellness in our modern sauna facility
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Book Now</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src={heroSauna} 
            alt="Luxury sauna interior" 
            className="hero-img"
            onError={handleImageError}
          />
          <div className="hero-placeholder" style={{ display: 'none' }}>
            <span>🌡️</span>
            <p>Premium Sauna Experience</p>
          </div>
          <div className="hero-overlay">
            <div className="hero-badge">
              <span>🌡️</span>
              <p>Premium Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero 