import React, { useEffect } from 'react';

const Discounts = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const discounts = [
    {
      id: 1,
      icon: 'fas fa-shopping-basket',
      title: 'Daily Discounts',
      discount: '20% OFF',
      description: 'Essentials shopping',
      items: ['Soap, Shampoo, Facewash', 'Personal care items', 'Daily healthcare essentials'],
      color: '#28a745'
    },
    {
      id: 2,
      icon: 'fas fa-first-aid',
      title: 'Lockdown Discounts',
      discount: '10% OFF',
      description: 'First Aid kit',
      items: ['Masks worth Rs 399/- and above', 'Sanitizers worth Rs 599/- and above', 'Safety equipment'],
      color: '#ffc107',
      featured: true
    },
    {
      id: 3,
      icon: 'fas fa-user-md',
      title: "Doctor's Discounts",
      discount: '10% OFF',
      description: 'Prescribed medicines from our doctors',
      items: ['Regular BP and sugar checkups', 'Test result consultations', 'Follow-up care'],
      color: '#17a2b8'
    }
  ];

  return (
    <div className="discounts-page">
      <section className="discounts-section">
        <div className="discounts-container">
          <div className="section-header">
            <h2 className="section-heading">Special Discount Plans</h2>
            <p>Simple and affordable price plans for your health care</p>
          </div>

          <div className="discounts-grid">
            {discounts.map((discount) => (
              <div key={discount.id} className={`discount-card ${discount.featured ? 'featured' : ''}`}>
                <div className="card-header" style={{ borderColor: discount.color }}>
                  <i className={discount.icon} style={{ color: discount.color }}></i>
                  <h3>{discount.title}</h3>
                  {discount.featured && <div className="featured-badge">Best Value</div>}
                </div>
                <div className="card-body">
                  <h2 className="discount-amount" style={{ color: discount.color }}>
                    {discount.discount}
                  </h2>
                  <p className="discount-description">{discount.description}</p>
                  <ul className="discount-items">
                    {discount.items.map((item, index) => (
                      <li key={index}>
                        <i className="fas fa-check-circle" style={{ color: discount.color }}></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button className="discount-btn" style={{ 
                    background: `linear-gradient(135deg, ${discount.color}, ${discount.color}dd)` 
                  }}>
                    <i className="far fa-money-bill-alt"></i> Get Discount
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="terms-section">
            <h3><i className="fas fa-info-circle"></i> Terms & Conditions</h3>
            <ul>
              <li>Discounts are valid on MRP of products</li>
              <li>Offers cannot be clubbed with other discounts</li>
              <li>Valid prescription required for scheduled medicines</li>
              <li>Home delivery available within city limits</li>
              <li>Minimum order value may apply for some discounts</li>
            </ul>
          </div>
        </div>
      </section>

      <style jsx>{`
        .discounts-page {
          margin-top: 70px;
          min-height: calc(100vh - 70px);
        }

        .discounts-section {
          background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
          padding: 80px 20px;
          min-height: calc(100vh - 70px);
        }

        .discounts-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .discounts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .discount-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: all 0.3s ease;
          position: relative;
        }

        .discount-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }

        .discount-card.featured {
          border: 3px solid #ffd700;
          transform: scale(1.05);
        }

        .discount-card.featured:hover {
          transform: scale(1.08) translateY(-10px);
        }

        .card-header {
          padding: 30px;
          text-align: center;
          border-bottom: 3px solid;
          position: relative;
        }

        .card-header i {
          font-size: 3rem;
          margin-bottom: 15px;
        }

        .card-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2d3748;
          margin: 0;
        }

        .featured-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #ffd700;
          color: #2d3748;
          padding: 5px 15px;
          border-radius: 20px;
          font-weight: 700;
          font-size: 0.85rem;
        }

        .card-body {
          padding: 30px;
          text-align: center;
        }

        .discount-amount {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 10px;
        }

        .discount-description {
          font-size: 1.1rem;
          color: #6c757d;
          margin-bottom: 25px;
          font-weight: 500;
        }

        .discount-items {
          list-style: none;
          padding: 0;
          margin-bottom: 30px;
          text-align: left;
        }

        .discount-items li {
          padding: 12px 0;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: #2d3748;
        }

        .discount-items li:last-child {
          border-bottom: none;
        }

        .discount-items li i {
          margin-top: 2px;
          font-size: 1.1rem;
        }

        .discount-btn {
          width: 100%;
          padding: 15px;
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

        .discount-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .terms-section {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .terms-section h3 {
          color: #2d3748;
          font-size: 1.5rem;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .terms-section h3 i {
          color: #ff4c68;
        }

        .terms-section ul {
          list-style: none;
          padding: 0;
        }

        .terms-section ul li {
          padding: 12px 0;
          padding-left: 30px;
          position: relative;
          color: #6c757d;
          line-height: 1.6;
        }

        .terms-section ul li::before {
          content: '•';
          position: absolute;
          left: 10px;
          color: #ff4c68;
          font-size: 1.5rem;
          line-height: 1;
        }

        @media (max-width: 768px) {
          .discounts-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .discount-card.featured {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Discounts;