import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text-container">
              <div className="hero-badge">
                <i className="fas fa-shield-alt"></i> Trusted Healthcare Partner
              </div>
              <h1 className="hero-heading">
                Your Health, Our <span className="highlight-text">Priority</span>
              </h1>
              <p className="hero-subheading">
                Get medicines and healthcare essentials delivered safely to your doorstep during quarantine. Quality care, just a call away.
              </p>
              <div className="hero-buttons">
                <button className="hero-btn pulse-button" onClick={() => setShowOrderModal(true)}>
                  <i className="fas fa-phone-alt"></i> Call Now
                </button>
                <Link to="/features" className="hero-btn-secondary">
                  <i className="fas fa-info-circle"></i> Learn More
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <h3>500+</h3>
                  <p>Medicines</p>
                </div>
                <div className="stat-item">
                  <h3>1000+</h3>
                  <p>Happy Customers</p>
                </div>
                <div className="stat-item">
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>
              </div>
            </div>

            <div className="hero-image-container">
              <div className="hero-image-wrapper">
                <img 
                  className="hero-image floating" 
                  src="https://images.unsplash.com/photo-1576602976047-174e57a47881?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxwaGFybWFjeXxlbnwwfHx8fDE3NjIwNjYxMzR8MA&ixlib=rb-4.1.0&q=85&w=600" 
                  alt="modern-pharmacy"
                />
                <div className="image-badge badge-1">
                  <i className="fas fa-check-circle"></i> Verified
                </div>
                <div className="image-badge badge-2">
                  <i className="fas fa-shipping-fast"></i> Fast Delivery
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-decoration decoration-1"></div>
        <div className="hero-decoration decoration-2"></div>
        <div className="hero-decoration decoration-3"></div>
      </section>

      {showOrderModal && (
        <OrderModal onClose={() => setShowOrderModal(false)} />
      )}

      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 100px 20px 50px;
          position: relative;
          overflow: hidden;
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.2);
          padding: 10px 20px;
          border-radius: 25px;
          color: white;
          font-weight: 600;
          margin-bottom: 20px;
          backdrop-filter: blur(10px);
        }

        .hero-heading {
          font-size: 3.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .highlight-text {
          background: linear-gradient(to right, #fff, rgba(255,255,255,0.8));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subheading {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          margin-bottom: 40px;
        }

        .hero-btn,
        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 35px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .hero-btn {
          background: white;
          color: #ff4c68;
        }

        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .hero-btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .hero-btn-secondary:hover {
          background: white;
          color: #ff4c68;
          transform: translateY(-3px);
        }

        .hero-stats {
          display: flex;
          gap: 40px;
        }

        .stat-item {
          text-align: center;
        }

        .stat-item h3 {
          font-size: 2.0rem;
          font-weight: 700;
          color: white;
          margin-bottom: 5px;
        }

        .stat-item p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1rem;
        }

        .hero-image-wrapper {
          position: relative;
        }

        .hero-image {
          width: 100%;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .image-badge {
          position: absolute;
          background: white;
          padding: 10px 20px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .badge-1 {
          top: 20px;
          left: -20px;
          color: #28a745;
        }

        .badge-2 {
          bottom: 20px;
          right: -20px;
          color: #ff4c68;
        }

        .hero-decoration {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          pointer-events: none;
        }

        .decoration-1 {
          width: 300px;
          height: 300px;
          top: -100px;
          right: -100px;
        }

        .decoration-2 {
          width: 200px;
          height: 200px;
          bottom: -50px;
          left: -50px;
        }

        .decoration-3 {
          width: 150px;
          height: 150px;
          top: 50%;
          right: 10%;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .hero-heading {
            font-size: 2.5rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .hero-stats {
            gap: 20px;
          }

          .stat-item h3 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

const OrderModal = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><i className="fas fa-phone-alt"></i> Contact Us</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div className="contact-info">
            <div className="info-item">
              <i className="fas fa-mobile"></i>
              <div>
                <h4>Call Us</h4>
                <p>9340174706</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <div>
                <h4>Email Us</h4>
                <p>muskankhatwani15@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(5px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 500px;
          width: 90%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.4s ease;
        }

        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .modal-header {
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          color: white;
          padding: 25px 30px;
          border-radius: 20px 20px 0 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          margin: 0;
          font-size: 1.5rem;
        }

        .modal-close {
          background: none;
          border: none;
          color: white;
          font-size: 2rem;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .modal-close:hover {
          transform: rotate(90deg);
        }

        .modal-body {
          padding: 30px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .info-item i {
          font-size: 2rem;
          color: #ff4c68;
        }

        .info-item h4 {
          margin: 0 0 5px 0;
          color: #2d3748;
        }

        .info-item p {
          margin: 0;
          color: #6c757d;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default Home;