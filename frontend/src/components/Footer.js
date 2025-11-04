import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="section-header">
          <h2 style={{ color: 'white', fontSize: '2.9rem' }}>Get In Touch</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)' }}>We're here to help you 24/7</p>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <i className="fab fa-twitter fa-2x"></i>
            <h3>@Muskan</h3>
          </div>

          <div className="contact-item">
            <i className="fas fa-mobile fa-2x"></i>
            <h3>934017470</h3>
          </div>

          <div className="contact-item">
            <i className="fab fa-instagram fa-2x"></i>
            <h3>muskan01</h3>
          </div>

          <div className="contact-item">
            <i className="fas fa-envelope fa-2x"></i>
            <h3>muskankhatwani15</h3>
          </div>
        </div>

        <div className="footer-social">
          <a href="https://twitter.com/Muskan" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="tel:934017470">
            <i className="fas fa-mobile"></i>
          </a>
          <a href="https://instagram.com/muskan01" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="mailto:muskankhatwani15@gmail.com">
            <i className="fas fa-envelope"></i>
          </a>
        </div>

        <p className="copyright">© Copyright 2020 medicaid - Your trusted healthcare partner</p>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          color: white;
          padding: 20px 20px 20px;
          margin-top: auto;
		  border-top: 2px solid white;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .section-header {
          margin-bottom: 40px;
        }

        .footer-contact {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }

        .contact-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .contact-item i {
          color: white;
          opacity: 0.9;
        }

        .contact-item h3 {
          font-size: 1.1rem;
          font-weight: 500;
          margin: 0;
        }

        .footer-social {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin-bottom: 20px;
        }

        .footer-social a {
          color: white;
          font-size: 1.5rem;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .footer-social a:hover {
          transform: scale(1.2);
          opacity: 0.8;
        }

        .copyright {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-top: 20px;
        }

        @media (max-width: 768px) {
          .footer-contact {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;