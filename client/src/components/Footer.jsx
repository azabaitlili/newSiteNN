import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: 'Услуги',
      links: ['Гражданские дела', 'Арбитражные споры', 'Уголовные дела', 'Консультации']
    },
    {
      title: 'Информация',
      links: ['Обо мне', 'Судебная практика', 'Отзывы', 'Блог']
    },
    {
      title: 'Документы',
      links: ['Лицензия', 'Политика конфиденциальности', 'Договор оказания услуг']
    },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Telegram', icon: '✈️' },
    { name: 'Instagram', icon: '📷' },
  ];

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Лого и описание */}
            <div className="footer-logo">
              <div className="footer-logo-inner">
                <div className="footer-logo-icon">⚖️</div>
                <div className="footer-logo-text">
                  <div className="footer-logo-title">Александр Петров</div>
                  <div className="footer-logo-subtitle">Адвокат</div>
                </div>
              </div>
              <p className="footer-description">
                Профессиональная юридическая помощь. Защита прав и интересов 
                в судах общей юрисдикции и арбитражных судах.
              </p>
              <div className="footer-social">
                {socialLinks.map((social, idx) => (
                  <a key={idx} href="#" className="social-link">
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-name">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Ссылки */}
            <div className="footer-links">
              {footerLinks.map((column, idx) => (
                <div key={idx} className="footer-column">
                  <h4 className="footer-column-title">{column.title}</h4>
                  <ul className="footer-column-list">
                    {column.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <a href="#" className="footer-link">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя часть */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              <p>© {currentYear} Александр Петров. Все права защищены.</p>
              <p className="footer-license">Лицензия №77/12345 от 12.01.2010</p>
            </div>
            
            <div className="footer-bottom-right">
              {/* Гарантия */}
              <div className="footer-guarantee">
                <div className="guarantee-icon">🛡️</div>
                <div className="guarantee-text">
                  <div className="guarantee-label">Застрахована</div>
                  <div className="guarantee-title">проф. ответственность</div>
                </div>
              </div>
              
              {/* Кнопка срочной консультации */}
              <a href="#contact" className="btn btn-burgundy">
                Срочная консультация
              </a>
            </div>
          </div>
          
          {/* Юридическое уведомление */}
          <div className="footer-notice">
            <p>
              Информация на сайте не является публичной офертой. 
              Стоимость услуг определяется после консультации.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #111;
          color: white;
        }
        
        .footer-main {
          padding: 60px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .footer-content {
          display: grid;
          gap: 50px;
        }
        
        .footer-logo-inner {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .footer-logo-icon {
          font-size: 36px;
        }
        
        .footer-logo-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 5px;
        }
        
        .footer-logo-subtitle {
          color: #aaa;
          font-size: 0.9rem;
        }
        
        .footer-description {
          color: #aaa;
          line-height: 1.6;
          margin-bottom: 25px;
          max-width: 400px;
        }
        
        .footer-social {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }
        
        .social-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: white;
          text-decoration: none;
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          transition: background 0.3s;
        }
        
        .social-link:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        
        .social-icon {
          font-size: 18px;
        }
        
        .social-name {
          font-size: 14px;
        }
        
        .footer-links {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }
        
        .footer-column-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: white;
        }
        
        .footer-column-list {
          list-style: none;
          padding-left: 0;
        }
        
        .footer-column-list li {
          margin-bottom: 12px;
        }
        
        .footer-link {
          color: #aaa;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .footer-link:hover {
          color: white;
        }
        
        .footer-bottom {
          padding: 30px 0;
        }
        
        .footer-bottom-content {
          display: flex;
          flex-direction: column;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .footer-copyright p {
          color: #aaa;
          margin-bottom: 8px;
        }
        
        .footer-license {
          font-size: 0.9rem;
          color: #777;
        }
        
        .footer-bottom-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .footer-guarantee {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .guarantee-icon {
          font-size: 32px;
        }
        
        .guarantee-label {
          font-size: 12px;
          color: #aaa;
          margin-bottom: 2px;
        }
        
        .guarantee-title {
          font-weight: 700;
          font-size: 0.9rem;
        }
        
        .btn-burgundy {
          background: #8B0000;
          color: white;
          padding: 12px 24px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 600;
          text-align: center;
          transition: background 0.3s;
        }
        
        .btn-burgundy:hover {
          background: #a00000;
        }
        
        .footer-notice {
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
        }
        
        .footer-notice p {
          color: #777;
          font-size: 0.9rem;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.5;
        }
        
        @media (min-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr 2fr;
          }
          
          .footer-bottom-content {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
          
          .footer-bottom-right {
            flex-direction: row;
            align-items: center;
          }
        }
        
        @media (min-width: 992px) {
          .footer-links {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        @media (max-width: 767px) {
          .footer-main {
            padding: 40px 0;
          }
          
          .footer-social {
            justify-content: center;
          }
          
          .footer-column {
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;