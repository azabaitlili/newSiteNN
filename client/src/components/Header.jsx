import React, { useState } from 'react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Главная', href: '#home' },
    { name: 'Услуги', href: '#services' },
    { name: 'Обо мне', href: '#about' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <header className="header bg-navy">
      <div className="container">
        <div className="header-inner">
          {/* Логотип */}
          <div className="logo">
            <div className="logo-icon">⚖️</div>
            <div className="logo-text">
              <div className="logo-title">Родина Олеся Юрьевна</div>
              <div className="logo-subtitle">Адвокат | Юридические услуги</div>
            </div>
          </div>

          {/* Навигация для десктопа */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="nav-link">{item.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Контакты и кнопка */}
          <div className="header-actions">
            <div className="header-phone">
              <div className="phone-label">Бесплатная консультация</div>
              <a href="tel:+74951234567" className="phone-number">+7 (927) 104-43-16</a>
            </div>
            <a href="#contact" className="btn btn-primary">Записаться</a>
          </div>

          {/* Кнопка мобильного меню */}
          <button 
            className="mobile-menu-btn" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Мобильное меню */}
        {menuOpen && (
          <div className="mobile-menu">
            <ul className="mobile-nav-list">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="mobile-nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-actions">
              <a href="tel:+74951234567" className="mobile-phone">+7 (927) 104 43 16</a>
              <a href="#contact" className="btn btn-primary">Записаться</a>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .header-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .logo-icon {
          font-size: 28px;
        }
        
        .logo-title {
          font-weight: 700;
          font-size: 18px;
        }
        
        .logo-subtitle {
          font-size: 12px;
          opacity: 0.8;
        }
        
        .desktop-nav {
          display: none;
        }
        
        .nav-list {
          display: flex;
          gap: 30px;
          list-style: none;
        }
        
        .nav-link {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: opacity 0.3s;
        }
        
        .nav-link:hover {
          opacity: 0.8;
        }
        
        .header-actions {
          display: none;
          align-items: center;
          gap: 20px;
        }
        
        .header-phone {
          text-align: right;
        }
        
        .phone-label {
          font-size: 12px;
          opacity: 0.8;
        }
        
        .phone-number {
          color: white;
          text-decoration: none;
          font-weight: 700;
          font-size: 16px;
        }
        
        .mobile-menu-btn {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 5px;
        }
        
        .mobile-menu {
          padding: 20px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .mobile-nav-list {
          list-style: none;
          margin-bottom: 20px;
        }
        
        .mobile-nav-link {
          display: block;
          color: white;
          text-decoration: none;
          padding: 12px 0;
          font-size: 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .mobile-actions {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .mobile-phone {
          color: white;
          text-decoration: none;
          font-weight: 700;
          font-size: 18px;
          text-align: center;
        }
        
        @media (min-width: 992px) {
          .desktop-nav,
          .header-actions {
            display: flex;
          }
          
          .mobile-menu-btn,
          .mobile-menu {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;