import React from 'react';

const Services = () => {
  const services = [
    {
      category: 'Гражданское право',
      items: [
        { name: 'Жилищные споры', price: 'от 25 000 ₽' },
        { name: 'Наследственные дела', price: 'от 30 000 ₽' },
        { name: 'Семейные споры', price: 'от 20 000 ₽' },
        { name: 'Защита прав потребителей', price: 'от 15 000 ₽' },
      ]
    },
    {
      category: 'Арбитражные споры',
      items: [
        { name: 'Банкротство физических лиц', price: 'от 50 000 ₽' },
        { name: 'Споры с контрагентами', price: 'от 40 000 ₽' },
        { name: 'Налоговые споры', price: 'от 45 000 ₽' },
        { name: 'Защита в ФАС', price: 'от 35 000 ₽' },
      ]
    },
    {
      category: 'Уголовное право',
      items: [
        { name: 'Защита на следствии', price: 'от 60 000 ₽' },
        { name: 'Защита в суде', price: 'от 80 000 ₽' },
        { name: 'Обжалование приговора', price: 'от 70 000 ₽' },
        { name: 'Досрочное освобождение', price: 'от 50 000 ₽' },
      ]
    }
  ];

  return (
    <section id="services" className="services section-container bg-gray">
      <div className="container">
        <h2>Юридические услуги</h2>
        <p className="text-center mb-5" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Полный комплекс юридических услуг для физических и юридических лиц. 
          Работаем как по разовым поручениям, так и по абонентскому обслуживанию.
        </p>
        
        <div className="services-grid">
          {services.map((category, idx) => (
            <div key={idx} className="service-category">
              <div className="category-header">
                <h3 className="text-navy">{category.category}</h3>
                <div className="category-divider"></div>
              </div>
              
              <div className="service-items">
                {category.items.map((service, serviceIdx) => (
                  <div key={serviceIdx} className="service-item">
                    <div className="service-info">
                      <div className="service-name">{service.name}</div>
                    </div>
                    <div className="service-price">
                      <div className="price-amount">{service.price}</div>
                      <a href="#contact" className="price-link">Консультация</a>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="category-footer">
                <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Обсудить дело
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="services-features">
          <div className="feature">
            <div className="feature-number">30 мин</div>
            <div className="feature-label">Бесплатная консультация</div>
          </div>
          <div className="feature">
            <div className="feature-number">24/7</div>
            <div className="feature-label">Экстренная помощь</div>
          </div>
          <div className="feature">
            <div className="feature-number">100%</div>
            <div className="feature-label">Конфиденциальность</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .services {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }
        
        .service-category {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
        }
        
        .service-category:hover {
          transform: translateY(-5px);
        }
        
        .category-header {
          padding: 25px 25px 15px;
          border-bottom: 1px solid #eee;
        }
        
        .category-header h3 {
          margin-bottom: 10px;
          font-size: 1.5rem;
        }
        
        .category-divider {
          width: 50px;
          height: 3px;
          background: #8B0000;
        }
        
        .service-items {
          padding: 20px 25px;
        }
        
        .service-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid #f5f5f5;
          transition: background 0.3s;
        }
        
        .service-item:hover {
          background: #f9f9f9;
        }
        
        .service-item:last-child {
          border-bottom: none;
        }
        
        .service-name {
          font-weight: 500;
          color: #333;
        }
        
        .service-price {
          text-align: right;
        }
        
        .price-amount {
          font-weight: 700;
          color: #1e3a8a;
          font-size: 1.1rem;
        }
        
        .price-link {
          display: block;
          font-size: 14px;
          color: #8B0000;
          text-decoration: none;
          margin-top: 5px;
          font-weight: 500;
        }
        
        .price-link:hover {
          text-decoration: underline;
        }
        
        .category-footer {
          padding: 20px 25px;
          background: #f9f9f9;
          border-top: 1px solid #eee;
        }
        
        .services-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        }
        
        .feature {
          text-align: center;
          padding: 20px;
        }
        
        .feature-number {
          font-size: 3rem;
          font-weight: 700;
          color: #D4AF37;
          margin-bottom: 10px;
        }
        
        .feature-label {
          color: #666;
          font-size: 1.1rem;
        }
        
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          
          .services-features {
            grid-template-columns: 1fr;
            padding: 30px 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;