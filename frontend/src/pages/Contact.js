import React, { useState, useEffect } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8000/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setNotification({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setNotification(null), 5000);
      } else {
        setNotification({ type: 'error', message: data.message });
      }
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to send message. Please try again.' });
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-section">
        <div className="contact-container">
          
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Fill out the form and our team will get back to you within 24 hours.</p>
              
              <div className="info-items">
                <div className="info-item">
                  <i className="fas fa-phone"></i>
                  <div>
                    <h4>Phone</h4>
                    <p>934017470</p>
                  </div>
                </div>

                <div className="info-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>muskankhatwani15@gmail.com</p>
                  </div>
                </div>

              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="https://twitter.com/Muskan" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://instagram.com/muskan01" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="mailto:muskankhatwani15@gmail.com">
                    <i className="fas fa-envelope"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label><i className="fas fa-user"></i> Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><i className="fas fa-envelope"></i> Email</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label><i className="fas fa-phone"></i> Phone</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label><i className="fas fa-comment"></i> Message</label>
                  <textarea 
                    rows="5" 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="How can we help you?"
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <i className="fas fa-paper-plane"></i> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          margin-top: 70px;
          min-height: calc(100vh - 70px);
        }

        .contact-section {
          background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
          padding: 20px 20px;
          min-height: calc(100vh - 70px);
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .notification {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          border-radius: 15px;
          margin-bottom: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .notification-success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .notification-error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        .notification i {
          font-size: 1.5rem;
        }

        .notification span {
          flex: 1;
          font-weight: 500;
        }

        .notification button {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          opacity: 0.6;
          transition: opacity 0.3s ease;
        }

        .notification button:hover {
          opacity: 1;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 40px;
        }

        .contact-info {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .contact-info h3 {
          color: #ff4c68;
          font-size: 2rem;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .contact-info > p {
          color: #6c757d;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .info-items {
          display: flex;
          flex-direction: column;
          gap: 25px;
          margin-bottom: 40px;
        }

        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 15px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .info-item:hover {
          background: #f8f9fa;
          transform: translateX(10px);
        }

        .info-item i {
          font-size: 1.5rem;
          color: #ff4c68;
          min-width: 30px;
        }

        .info-item h4 {
          color: #2d3748;
          margin: 0 0 5px 0;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .info-item p {
          color: #6c757d;
          margin: 0;
          font-weight: 500;
        }

        .social-links h4 {
          color: #2d3748;
          margin-bottom: 15px;
          font-size: 1.1rem;
        }

        .social-icons {
          display: flex;
          gap: 15px;
        }

        .social-icons a {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 1.3rem;
          transition: all 0.3s ease;
        }

        .social-icons a:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(255, 76, 104, 0.4);
        }

        .contact-form-wrapper {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: block;
          margin-bottom: 10px;
          color: #2d3748;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .form-group label i {
          margin-right: 8px;
          color: #ff4c68;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          font-family: 'Montserrat', sans-serif;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #ff4c68;
          box-shadow: 0 0 0 3px rgba(255, 76, 104, 0.1);
        }

        .form-group textarea {
          resize: vertical;
        }

        .submit-btn {
          width: 100%;
          padding: 15px;
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          color: white;
          border: none;
          border-radius: 30px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255, 76, 104, 0.4);
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;