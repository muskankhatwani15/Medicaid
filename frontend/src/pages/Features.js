import React, { useEffect } from 'react';

const Features = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="features-page">
      <section className="features-section">
        <div className="features-container">
          <div className="section-header">
            <h2 className="section-heading">Why Choose Medicaid?</h2>
            <p className="section-subheading">Experience healthcare excellence with our premium services</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-content">
                <div className="feature-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1561328165-f0b762a9508e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwc3VwcGxpZXN8ZW58MHx8fHwxNzYyMDY2MTI5fDA&ixlib=rb-4.1.0&q=85&w=400" 
                    alt="easy-ordering" 
                    className="feature-img"
                  />
                </div>
                <div className="feature-icon-overlay">
                  <i className="fas fa-check-circle fa-3x"></i>
                </div>
                <h3 className="feature-title">Easy to Order</h3>
                <p className="feature-description">
                  Simple and hassle-free ordering process. Browse, select, and call - we'll handle the rest with care and precision.
                </p>
                <div className="feature-list">
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Quick selection
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Instant support
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Easy payment
                  </div>
                </div>
              </div>
            </div>

            <div className="feature-card featured">
              <div className="feature-content">
                <div className="feature-badge">Popular</div>
                <div className="feature-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1581056771085-3ce30d907416?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxtZWRpY2FsJTIwc3VwcGxpZXN8ZW58MHx8fHwxNzYyMDY2MTI5fDA&ixlib=rb-4.1.0&q=85&w=400" 
                    alt="variety" 
                    className="feature-img"
                  />
                </div>
                <div className="feature-icon-overlay">
                  <i className="fas fa-bullseye fa-3x"></i>
                </div>
                <h3 className="feature-title">Wide Selection</h3>
                <p className="feature-description">
                  Comprehensive range of medicines and generic substitutes. We provide complete medical store services at your fingertips.
                </p>
                <div className="feature-list">
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> 500+ medicines
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Generic options
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Health essentials
                  </div>
                </div>
              </div>
            </div>

            <div className="feature-card">
              <div className="feature-content">
                <div className="feature-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1580281657527-47f249e8f4df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHxwaGFybWFjeXxlbnwwfHx8fDE3NjIwNjYxMzR8MA&ixlib=rb-4.1.0&q=85&w=400" 
                    alt="guaranteed" 
                    className="feature-img"
                  />
                </div>
                <div className="feature-icon-overlay">
                  <i className="fas fa-heart fa-3x"></i>
                </div>
                <h3 className="feature-title">Guaranteed Quality</h3>
                <p className="feature-description">
                  Authentic medicines with verified quality. Your health is our responsibility, delivered with utmost care and reliability.
                </p>
                <div className="feature-list">
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Verified products
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> Safe delivery
                  </div>
                  <div className="feature-list-item">
                    <i className="fas fa-check"></i> 100% authentic
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="feature-highlights">
            <div className="highlight-item">
              <i className="fas fa-shipping-fast"></i>
              <span>Fast Delivery</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-shield-alt"></i>
              <span>Secure Payment</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-headset"></i>
              <span>24/7 Support</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-certificate"></i>
              <span>Certified Products</span>
            </div>
          </div>

          {/* Partners Section with Logos */}
          <div className="partners-section">
            <h3 style={{ color: '#2d3748', marginBottom: '40px', fontSize: '2rem', textAlign: 'center' }}>
              Trusted Pharmaceutical Partners
            </h3>
            <div className="partners-grid">
              <div className="partner-logo">
				<span>Ranbaxy</span>
              </div>
              <div className="partner-logo">
			    <span>Biocon</span>
              </div>
              <div className="partner-logo">
				<span>Cipla</span>
              </div>
              <div className="partner-logo">
				<span>Cadila</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .features-page {
          margin-top: 70px;
          min-height: calc(100vh - 70px);
        }

        .features-section {
          background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 50%, #f8f9fa 100%);
          padding: 80px 20px;
        }

        .features-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .feature-card {
          position: relative;
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-10px);
        }

        .feature-content {
          background: white;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          height: 100%;
          position: relative;
          transition: box-shadow 0.3s ease;
        }

        .feature-card:hover .feature-content {
          box-shadow: 0 15px 60px rgba(0, 0, 0, 0.15);
        }

        .feature-card.featured .feature-content {
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          color: white;
          border: 3px solid #ffd700;
        }

        .feature-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #ffd700;
          color: #2d3748;
          padding: 5px 15px;
          border-radius: 20px;
          font-weight: 700;
          font-size: 0.9rem;
          z-index: 1;
        }

        .feature-image-wrapper {
          width: 100%;
          height: 220px;
          border-radius: 15px;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .feature-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .feature-card:hover .feature-img {
          transform: scale(1.1);
        }

        .feature-icon-overlay {
          display: flex;
          justify-content: center;
          margin: 20px 0;
        }

        .feature-icon-overlay i {
          color: #ff4c68;
        }

        .feature-card.featured .feature-icon-overlay i {
          color: white;
        }

        .feature-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 15px;
          color: #2d3748;
        }

        .feature-card.featured .feature-title {
          color: white;
        }

        .feature-description {
          font-size: 1rem;
          line-height: 1.6;
          color: #6c757d;
          margin-bottom: 20px;
        }

        .feature-card.featured .feature-description {
          color: rgba(255, 255, 255, 0.9);
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature-list-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.95rem;
          color: #2d3748;
        }

        .feature-card.featured .feature-list-item {
          color: white;
        }

        .feature-list-item i {
          color: #28a745;
        }

        .feature-card.featured .feature-list-item i {
          color: #ffd700;
        }

        .feature-highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          margin-bottom: 60px;
        }

        .highlight-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          text-align: center;
        }

        .highlight-item i {
          font-size: 2.5rem;
          color: #ff4c68;
        }

        .highlight-item span {
          font-weight: 600;
          color: #2d3748;
          font-size: 1.1rem;
        }

        .partners-section {
          padding: 60px 40px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .partners-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 40px;
          align-items: center;
        }

        .partner-logo {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 15px;
          transition: all 0.3s ease;
          min-height: 100px;
        }

        .partner-logo:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          background: white;
        }

        .partner-logo img {
          max-width: 150px;
          max-height: 60px;
          width: auto;
          height: auto;
          object-fit: contain;
          filter: grayscale(100%);
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .partner-logo:hover img {
          filter: grayscale(0%);
          opacity: 1;
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .feature-highlights {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .partners-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Features;