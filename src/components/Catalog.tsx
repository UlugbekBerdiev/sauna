import React, { useState, useEffect } from 'react'
import catalogPdf from '../assets/Catalog.pdf'
import sauna1 from '../assets/mw20_1-1.png'
import sauna2 from '../assets/mw16_2-1.png'
import sauna3 from '../assets/mw12_2-1.png'
import './Catalog.css'

const Catalog = () => {
  const [selectedSauna, setSelectedSauna] = useState<number | null>(null)

  const saunaProducts = [
    {
      id: 1,
      name: 'Traditional Finnish Sauna',
      image: sauna1,
      price: '$8,500',
      description: 'Authentic Finnish sauna with premium wood construction, optimal temperature control, and traditional design. Perfect for traditional sauna experience.',
      features: [
        '90°C optimal temperature',
        'Premium cedar wood',
        'Traditional design',
        'Seats 4-6 people',
        'Steam generator included'
      ],
      dimensions: '2.4m x 2.4m x 2.2m',
      power: '9kW heater'
    },
    {
      id: 2,
      name: 'Modern Infrared Sauna',
      image: sauna2,
      price: '$6,200',
      description: 'Contemporary infrared sauna with advanced technology for deep tissue heating. Energy efficient and perfect for health-conscious users.',
      features: [
        'Infrared heating system',
        'Energy efficient',
        'Modern design',
        'Seats 2-4 people',
        'Digital controls'
      ],
      dimensions: '2.0m x 1.8m x 2.0m',
      power: '3.5kW infrared'
    },
    {
      id: 3,
      name: 'Luxury Spa Sauna',
      image: sauna3,
      price: '$12,800',
      description: 'Premium spa-grade sauna with luxury amenities, chromotherapy lighting, and advanced climate control. The ultimate wellness experience.',
      features: [
        'Chromo therapy lighting',
        'Climate control system',
        'Luxury materials',
        'Seats 6-8 people',
        'Bluetooth speakers'
      ],
      dimensions: '3.0m x 2.8m x 2.4m',
      power: '12kW premium heater'
    }
  ]

  const openPdf = () => {
    window.open(catalogPdf, '_blank')
  }

  const downloadPdf = () => {
    const link = document.createElement('a')
    link.href = catalogPdf
    link.download = 'Sauna-Catalog.pdf'
    link.click()
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedSauna) {
        setSelectedSauna(null)
      }
    }

    if (selectedSauna) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [selectedSauna])

  return (
    <section id="catalog" className="catalog">
      <div className="catalog-container">
        <h2 className="section-title">Our Sauna Products</h2>
        <p className="section-subtitle">
          Choose from our premium selection of saunas, each designed for different needs and preferences
        </p>
        
        <div className="catalog-grid">
          {saunaProducts.map((sauna) => (
            <div key={sauna.id} className="sauna-card">
              <div className="sauna-image">
                <img 
                  src={sauna.image} 
                  alt={sauna.name}
                  className="sauna-img"
                />
                <div className="sauna-overlay">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedSauna(sauna.id)}
                  >
                    View Details
                  </button>
                </div>
              </div>
              
              <div className="sauna-content">
                <h3 className="sauna-name">{sauna.name}</h3>
                <div className="sauna-price">{sauna.price}</div>
                <p className="sauna-description">{sauna.description}</p>
                
                <div className="sauna-specs">
                  <div className="spec">
                    <span className="spec-label">Dimensions:</span>
                    <span className="spec-value">{sauna.dimensions}</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Power:</span>
                    <span className="spec-value">{sauna.power}</span>
                  </div>
                </div>
                
                <div className="sauna-features">
                  {sauna.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="sauna-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedSauna(sauna.id)}
                  >
                    Get Quote
                  </button>
                  <button className="btn btn-secondary">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="catalog-footer">
          <div className="catalog-cta">
            <h3>Need a Custom Solution?</h3>
            <p>Contact us for custom sauna designs and special requirements</p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={openPdf}>
                📄 View Full Catalog
              </button>
              <button className="btn btn-secondary" onClick={downloadPdf}>
                📥 Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Sauna Detail Modal */}
        {selectedSauna && (
          <div className="sauna-modal" onClick={() => setSelectedSauna(null)}>
            <div className="sauna-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedSauna(null)}>
                ✕
              </button>
              
              {(() => {
                const sauna = saunaProducts.find(s => s.id === selectedSauna)
                if (!sauna) return null
                
                return (
                  <div className="modal-sauna-details">
                    <div className="modal-image">
                      <img src={sauna.image} alt={sauna.name} />
                    </div>
                    
                    <div className="modal-info">
                      <h2>{sauna.name}</h2>
                      <div className="modal-price">{sauna.price}</div>
                      <p className="modal-description">{sauna.description}</p>
                      
                      <div className="modal-specs">
                        <h4>Specifications</h4>
                        <div className="specs-grid">
                          <div className="spec-item">
                            <span className="spec-label">Dimensions:</span>
                            <span className="spec-value">{sauna.dimensions}</span>
                          </div>
                          <div className="spec-item">
                            <span className="spec-label">Power:</span>
                            <span className="spec-value">{sauna.power}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="modal-features">
                        <h4>Features</h4>
                        <ul className="features-list">
                          {sauna.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="modal-actions">
                        <button className="btn btn-primary">
                          Request Quote
                        </button>
                        <button className="btn btn-secondary">
                          Contact Sales
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Catalog 