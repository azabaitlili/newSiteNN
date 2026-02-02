import React from 'react';

const About = () => {
  return (
    <section id="about" className="about section-container bg-white">
      <div className="container">
        <h2>Профессиональный адвокат</h2>
        
        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder">
              <div className="image-overlay"></div>
              <div className="image-info">
                <h3>Родина Олеся Юрьевна</h3>
                <p>Адвокат, член Адвокатской палаты г. Москвы</p>
                <div className="image-badges">
                  <span className="badge">Стаж 15 лет</span>
                  <span className="badge badge-burgundy">Кандидат наук</span>
                </div>
              </div>
            </div>
            
            <div className="certificates">
              <div className="certificate">
                <div className="cert-label">Сертификат</div>
                <div className="cert-number">№ 12345</div>
              </div>
              <div className="certificate">
                <div className="cert-label">Сертификат</div>
                <div className="cert-number">№ 23456</div>
              </div>
              <div className="certificate">
                <div className="cert-label">Сертификат</div>
                <div className="cert-number">№ 34567</div>
              </div>
            </div>
          </div>
          
          <div className="about-text">
            <p className="about-paragraph">
              Специализируюсь на комплексной защите прав граждан и бизнеса с 2008 года. 
              Окончил Московскую государственную юридическую академию, защитил кандидатскую 
              диссертацию по гражданскому праву.
            </p>
            
            <p className="about-paragraph">
              Регулярно прохожу повышение квалификации, участвую в международных 
              конференциях и семинарах. Автор более 20 научных публикаций по юридической 
              тематике.
            </p>
            
            <div className="education">
              <h3>Образование и квалификация:</h3>
              <ul className="education-list">
                <li>Московская государственная юридическая академия (с отличием)</li>
                <li>Кандидат юридических наук</li>
                <li>Член Адвокатской палаты г. Москвы</li>
                <li>Сертифицированный медиатор</li>
                <li>Член Ассоциации юристов России</li>
              </ul>
            </div>
            
            <div className="principles">
              <h3>Принципы работы:</h3>
              <div className="principles-grid">
                <div className="principle">
                  <div className="principle-title">Конфиденциальность</div>
                  <div className="principle-desc">Полная защита информации</div>
                </div>
                <div className="principle">
                  <div className="principle-title">Честность</div>
                  <div className="principle-desc">Реальная оценка перспектив</div>
                </div>
                <div className="principle">
                  <div className="principle-title">Профессионализм</div>
                  <div className="principle-desc">Глубокое знание права</div>
                </div>
                <div className="principle">
                  <div className="principle-title">Результат</div>
                  <div className="principle-desc">Нацеленность на победу</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          display: grid;
          gap: 60px;
        }
        
        .about-image {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .image-placeholder {
          height: 400px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 15px;
          position: relative;
          overflow: hidden;
        }
        
        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.2) 100%);
        }
        
        .image-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 30px;
          color: white;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
        }
        
        .image-info h3 {
          color: #333;
          margin-bottom: 5px;
          font-size: 1.8rem;
        }
        
        .image-info p {
          color: #666;
          margin-bottom: 15px;
        }
        
        .image-badges {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        
        .badge {
          background: rgba(30, 58, 138, 0.1);
          color: #1e3a8a;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
        }
        
        .badge-burgundy {
          background: rgba(139, 0, 0, 0.1);
          color: #8B0000;
        }
        
        .certificates {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }
        
        .certificate {
          background: #f8f9fa;
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          border: 1px solid #e9ecef;
        }
        
        .cert-label {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        
        .cert-number {
          font-weight: 700;
          color: #1e3a8a;
          font-size: 1.1rem;
        }
        
        .about-text {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        
        .about-paragraph {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #555;
        }
        
        .education h3 {
          margin-bottom: 15px;
          color: #333;
        }
        
        .education-list {
          list-style: none;
          padding-left: 0;
        }
        
        .education-list li {
          padding: 8px 0;
          padding-left: 30px;
          position: relative;
          color: #555;
        }
        
        .education-list li:before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #8B0000;
          font-weight: bold;
        }
        
        .principles {
          padding-top: 20px;
          border-top: 1px solid #eee;
        }
        
        .principles h3 {
          margin-bottom: 20px;
          color: #333;
        }
        
        .principles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .principle {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 10px;
          border-left: 4px solid #1e3a8a;
        }
        
        .principle-title {
          font-weight: 700;
          color: #1e3a8a;
          margin-bottom: 5px;
          font-size: 1.1rem;
        }
        
        .principle-desc {
          color: #666;
          font-size: 0.95rem;
        }
        
        @media (min-width: 992px) {
          .about-content {
            grid-template-columns: 1fr 1fr;
            align-items: start;
          }
        }
        
        @media (max-width: 768px) {
          .certificates {
            grid-template-columns: 1fr;
          }
          
          .principles-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;