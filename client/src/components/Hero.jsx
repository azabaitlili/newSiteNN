import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero section-container">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">Адвокатская палата г. Москвы</span>
            <h1 className="hero-title">
              Защита ваших
              <span className="hero-title-accent"> прав и интересов</span>
            </h1>
            <p className="hero-description">
              Профессиональная юридическая помощь по гражданским, 
              арбитражным и уголовным делам. 15+ лет успешной практики.
            </p>
            
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary btn-large">
                Бесплатная консультация
              </a>
              <a href="#services" className="btn btn-secondary btn-large">
                Услуги и цены
              </a>
            </div>
            
            <div className="hero-contacts">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-label">Звоните 24/7</div>
                  <a href="tel:+74951234567" className="contact-value">+7 (495) 123-45-67</a>
                </div>
              </div>
              
              <div className="contact-divider"></div>
              
              <div className="contact-item">
                <div className="contact-icon">⏰</div>
                <div>
                  <div className="contact-label">Часы работы</div>
                  <div className="contact-value">Пн-Пт: 9:00-19:00</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stats-card">
              <div className="stats-header">
                <div className="stats-badge">Статистика успеха</div>
              </div>
              
              <div className="stats-items">
                <div className="stat-item">
                  <div className="stat-icon">🏆</div>
                  <div className="stat-content">
                    <div className="stat-number">250+</div>
                    <div className="stat-label">Выигранных дел</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">⚖️</div>
                  <div className="stat-content">
                    <div className="stat-number">15+</div>
                    <div className="stat-label">Лет практики</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">📈</div>
                  <div className="stat-content">
                    <div className="stat-number">98%</div>
                    <div className="stat-label">Успешных решений</div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">🤝</div>
                  <div className="stat-content">
                    <div className="stat-number">500+</div>
                    <div className="stat-label">Довольных клиентов</div>
                  </div>
                </div>
              </div>
              
              <div className="stats-footer">
                <div className="license">Лицензия № 77/12345 от 12.01.2010</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          padding-top: 120px;
          padding-bottom: 80px;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }
        
        .hero-content {
          display: grid;
          gap: 60px;
        }
        
        .hero-badge {
          display: inline-block;
          background: rgba(30, 58, 138, 0.1);
          color: #1e3a8a;
          padding: 8px 20px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 30px;
        }
        
        .hero-title {
          font-size: 3rem;
          color: #333;
          margin-bottom: 20px;
          line-height: 1.1;
        }
        
        .hero-title-accent {
          color: #1e3a8a;
          display: block;
          margin-top: 10px;
        }
        
        .hero-description {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 40px;
          max-width: 600px;
        }
        
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 40px;
        }
        
        .btn-large {
          padding: 16px 32px;
          font-size: 1.1rem;
        }
        
        .hero-contacts {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 30px;
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .contact-icon {
          font-size: 24px;
        }
        
        .contact-label {
          font-size: 14px;
          color: #666;
        }
        
        .contact-value {
          font-weight: 700;
          color: #333;
          text-decoration: none;
          font-size: 18px;
        }
        
        .contact-divider {
          width: 1px;
          height: 40px;
          background: #ddd;
        }
        
        .hero-stats {
          display: flex;
          justify-content: center;
        }
        
        .stats-card {
          background: white;
          border-radius: 20px;
          padding: 40px 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          max-width: 400px;
          width: 100%;
          position: relative;
          border: 1px solid #eee;
        }
        
        .stats-header {
          position: relative;
          margin-bottom: 30px;
        }
        
        .stats-badge {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          background: #8B0000;
          color: white;
          padding: 10px 30px;
          border-radius: 25px;
          font-weight: 700;
          white-space: nowrap;
        }
        
        .stats-items {
          display: grid;
          gap: 25px;
        }
        
        .stat-item {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .stat-icon {
          font-size: 32px;
          width: 60px;
          height: 60px;
          background: rgba(30, 58, 138, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #1e3a8a;
        }
        
        .stat-label {
          color: #666;
        }
        
        .stats-footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          text-align: center;
        }
        
        .license {
          font-size: 14px;
          color: #666;
        }
        
        @media (min-width: 992px) {
          .hero-content {
            grid-template-columns: 1fr 1fr;
            align-items: center;
          }
          
          .hero-title {
            font-size: 3.5rem;
          }
        }
        
        @media (max-width: 768px) {
          .hero {
            padding-top: 100px;
            padding-bottom: 60px;
          }
          
          .hero-title {
            font-size: 2.2rem;
          }
          
          .hero-actions {
            flex-direction: column;
          }
          
          .hero-contacts {
            flex-direction: column;
            text-align: center;
          }
          
          .contact-divider {
            width: 100%;
            height: 1px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;