import React, { useState, useEffect } from 'react'
import {
  gallery1, gallery2, gallery3, gallery4, gallery5, gallery6,
  gallery7, gallery8, gallery9, gallery10, gallery11, gallery12,
  gallery13, gallery14, gallery15, gallery16
} from '../assets'
import './Gallery.css'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())

  const galleryImages = [
    { src: gallery1, alt: 'Sauna Interior 1', title: 'Traditional Sauna' },
    { src: gallery2, alt: 'Sauna Interior 2', title: 'Wellness Area' },
    { src: gallery3, alt: 'Sauna Interior 3', title: 'Relaxation Zone' },
    { src: gallery4, alt: 'Sauna Interior 4', title: 'Health Benefits' },
    { src: gallery5, alt: 'Sauna Interior 5', title: 'Private Sessions' },
    { src: gallery6, alt: 'Sauna Interior 6', title: 'Premium Experience' },
    { src: gallery7, alt: 'Sauna Interior 7', title: 'Luxury Facility' },
    { src: gallery8, alt: 'Sauna Interior 8', title: 'Modern Design' },
    { src: gallery9, alt: 'Sauna Interior 9', title: 'Comfort Zone' },
    { src: gallery10, alt: 'Sauna Interior 10', title: 'Wellness Center' },
    { src: gallery11, alt: 'Sauna Interior 11', title: 'Relaxation Room' },
    { src: gallery12, alt: 'Sauna Interior 12', title: 'Health Spa' },
    { src: gallery13, alt: 'Sauna Interior 13', title: 'Premium Spa' },
    { src: gallery14, alt: 'Sauna Interior 14', title: 'Luxury Spa' },
    { src: gallery15, alt: 'Sauna Interior 15', title: 'Wellness Spa' },
    { src: gallery16, alt: 'Sauna Interior 16', title: 'Modern Spa' }
  ]

  const openLightbox = (src: string) => {
    setSelectedImage(src)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set([...prev, index]))
  }

  const handleImageError = (index: number) => {
    console.warn(`Failed to load image ${index}`)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedImage) {
        closeLightbox()
      }
    }

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage])

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <h2 className="section-title">Our Sauna Gallery</h2>
        <p className="section-subtitle">
          Take a virtual tour of our beautiful sauna facility and wellness center
        </p>
        
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className={`gallery-item ${loadedImages.has(index) ? 'loaded' : ''}`}
              onClick={() => openLightbox(image.src)}
            >
              {!loadedImages.has(index) && (
                <div className="gallery-loading">
                  <div className="loading-spinner"></div>
                </div>
              )}
              <img 
                src={image.src} 
                alt={image.alt}
                className="gallery-img"
                loading="lazy"
                onLoad={() => handleImageLoad(index)}
                onError={() => handleImageError(index)}
              />
              <div className="gallery-overlay">
                <div className="gallery-info">
                  <h3>{image.title}</h3>
                  <span className="gallery-icon">🔍</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="lightbox" onClick={closeLightbox}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={closeLightbox}>
                ✕
              </button>
              <img 
                src={selectedImage} 
                alt="Sauna Gallery" 
                className="lightbox-img"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery 