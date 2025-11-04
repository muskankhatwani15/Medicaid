import React, { useState, useEffect } from 'react';

const Doctors = () => {
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sunit Chaudhary',
      specialty: 'Nephrologist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=faces',
      hospital: 'Shri Medishine Hospital and Research Center',
      clinic: 'Ram Medical Stores',
      location: 'New Rajendra Nagar, Raipur, Chhattisgarh',
      contact: '97134787',
      description: 'Expert healthcare at your service'
    },
    {
      id: 2,
      name: 'Dr. Amit Asati',
      specialty: 'Pulmonologist',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=faces',
      hospital: 'Shri Narayana Hospital',
      clinic: 'Ram Medical Stores',
      location: 'City kotwali road, budapara, Raipur, Chhattisgarh',
      contact: '87708895',
      description: 'Specialized care for your well-being'
    }
  ];

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowAppointmentModal(true);
  };

  return (
    <div className="doctors-page">
      <section className="doctors-section">
        <div className="doctors-container">
          <div className="section-header">
            <h2 className="section-heading" style={{ color: 'white' }}>Meet Our Expert Doctors</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem' }}>
              Consult with experienced healthcare professionals
            </p>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-image-wrapper">
                  <img src={doctor.image} alt={doctor.name} className="doctor-image" />
                  <div className="doctor-badge">
                    <i className="fas fa-user-md"></i>
                  </div>
                </div>
                <div className="doctor-info">
                  <h3 className="doctor-name">{doctor.name}</h3>
                  <p className="doctor-specialty">
                    <i className="fas fa-stethoscope"></i> {doctor.specialty}
                  </p>
                  <p className="doctor-description">{doctor.description}</p>
                  
                  <div className="doctor-details">
                    <div className="detail-item">
                      <i className="fas fa-hospital"></i>
                      <span>{doctor.hospital}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-clinic-medical"></i>
                      <span>{doctor.clinic}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>{doctor.location}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-phone"></i>
                      <span>{doctor.contact}</span>
                    </div>
                  </div>

                  <button 
                    className="appointment-btn"
                    onClick={() => handleBookAppointment(doctor)}
                  >
                    <i className="fas fa-calendar-check"></i> Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showAppointmentModal && (
        <AppointmentModal 
          doctor={selectedDoctor}
          onClose={() => {
            setShowAppointmentModal(false);
            setSelectedDoctor(null);
          }} 
        />
      )}

      <style jsx>{`
        .doctors-page {
          margin-top: 70px;
          min-height: calc(100vh - 70px);
        }

        .doctors-section {
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          padding: 80px 20px;
          min-height: calc(100vh - 70px);
        }

        .doctors-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 40px;
          margin-top: 60px;
        }

        .doctor-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease;
        }

        .doctor-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .doctor-image-wrapper {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
          background: linear-gradient(135deg, #ff4c68 0%, #ef8172 100%);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .doctor-image {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          object-fit: cover;
          border: 5px solid white;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .doctor-badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        }

        .doctor-badge i {
          color: #ff4c68;
          font-size: 1.5rem;
        }

        .doctor-info {
          padding: 30px;
        }

        .doctor-name {
          font-size: 1.8rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 10px;
        }

        .doctor-specialty {
          font-size: 1.1rem;
          color: #ff4c68;
          font-weight: 600;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .doctor-description {
          font-style: italic;
          color: #6c757d;
          margin-bottom: 20px;
          font-size: 1rem;
        }

        .doctor-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 25px;
        }

        .detail-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 0.95rem;
          color: #2d3748;
        }

        .detail-item i {
          color: #ff4c68;
          margin-top: 3px;
          min-width: 20px;
        }

        .appointment-btn {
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

        .appointment-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255, 76, 104, 0.4);
        }

        @media (max-width: 768px) {
          .doctors-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }
      `}</style>
    </div>
  );
};

const AppointmentModal = ({ doctor, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    reason: ''
  });
  const [notification, setNotification] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8000/appointment.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          doctor: doctor.name
        }),
      });

      const data = await response.json();

      if (data.success) {
        setNotification({ type: 'success', message: data.message });
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        setNotification({ type: 'error', message: data.message });
      }
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to book appointment. Please try again.' });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><i className="fas fa-calendar-check"></i> Book Appointment</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          {notification && (
            <div className={`notification notification-${notification.type}`}>
              {notification.message}
            </div>
          )}
          <div className="doctor-info-mini">
            <img src={doctor.image} alt={doctor.name} />
            <div>
              <h4>{doctor.name}</h4>
              <p>{doctor.specialty}</p>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-user"></i> Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label><i className="fas fa-envelope"></i> Email</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label><i className="fas fa-phone"></i> Phone</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label><i className="fas fa-calendar"></i> Date</label>
                <input 
                  type="date" 
                  required 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label><i className="fas fa-clock"></i> Preferred Time</label>
              <select 
                required
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              >
                <option value="">Select time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
              </select>
            </div>
            <div className="form-group">
              <label><i className="fas fa-notes-medical"></i> Reason for Visit</label>
              <textarea 
                rows="3"
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
              />
            </div>
            <button type="submit" className="submit-btn">
              <i className="fas fa-check"></i> Book Appointment
            </button>
          </form>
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
          overflow-y: auto;
          padding: 20px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.4s ease;
          margin: auto;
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

        .notification {
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-weight: 500;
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

        .doctor-info-mini {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 10px;
          margin-bottom: 25px;
        }

        .doctor-info-mini img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
        }

        .doctor-info-mini h4 {
          margin: 0 0 5px 0;
          color: #2d3748;
        }

        .doctor-info-mini p {
          margin: 0;
          color: #ff4c68;
          font-weight: 600;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #2d3748;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .form-group label i {
          margin-right: 8px;
          color: #ff4c68;
        }

        .form-group input,
        .form-group select,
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
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #ff4c68;
          box-shadow: 0 0 0 3px rgba(255, 76, 104, 0.1);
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
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Doctors;