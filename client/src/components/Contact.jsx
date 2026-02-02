import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    caseType: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Заявка отправлена! Я свяжусь с вами в течение 30 минут.');
    setFormData({ name: '', phone: '', email: '', caseType: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Телефон',
      value: '+7 (927) 104-43-16',
      link: 'tel:+79271044316',
      hours: 'Круглосуточно'
    },
    {
      icon: '📧',
      title: 'Email',
      value: 'Rodina-1704@mail.ru',
      link: 'mailto:Rodina-1704@mail.ru',
      hours: 'Ответ в течение дня'
    },
    {
      icon: '📍',
      title: 'Офис',
      value: 'Москва, ул. Тверская, д. 20',
      link: '#',
      hours: 'Пн-Пт: 9:00-19:00'
    },
  ];

  const caseTypes = [
    'Гражданское дело',
    'Арбитражный спор', 
    'Уголовное дело',
    'Наследственные вопросы',
    'Семейные споры',
    'Недвижимость',
    'Защита прав потребителей',
    'Другое'
  ];

  return (
    <section id="contact" className="contact section-container bg-gray">
      <div className="container">
        <h2>Запись на консультацию</h2>
        <p className="text-center mb-5" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Первая консультация (30 минут) — бесплатно. Оценим вашу ситуацию и предложим решение.
        </p>
        
        <div className="contact-content">
          {/* Левая колонка - контакты */}
          <div className="contact-info">
            <h3>Контакты для связи</h3>
            
            <div className="contact-cards">
              {contactInfo.map((info, idx) => (
                <a key={idx} href={info.link} className="contact-card">
                  <div className="contact-card-icon">{info.icon}</div>
                  <div className="contact-card-content">
                    <div className="contact-card-title">{info.title}</div>
                    <div className="contact-card-value">{info.value}</div>
                    <div className="contact-card-hours">{info.hours}</div>
                  </div>
                  <div className="contact-card-arrow">→</div>
                </a>
              ))}
            </div>
            
            {/* Как проходит консультация */}
            <div className="consultation-process">
              <h4>Как проходит консультация</h4>
              <ol className="process-steps">
                <li>Вы описываете ситуацию</li>
                <li>Анализируем документы (при наличии)</li>
                <li>Оцениваем перспективы дела</li>
                <li>Определяем стратегию защиты</li>
                <li>Обсуждаем стоимость услуг</li>
              </ol>
            </div>
          </div>

          {/* Правая колонка - форма */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Ваше имя *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Иванов Иван"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Телефон *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+7 (999) 999-99-99"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="caseType">Тип дела *</label>
                <select
                  id="caseType"
                  name="caseType"
                  value={formData.caseType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Выберите категорию</option>
                  {caseTypes.map((type, idx) => (
                    <option key={idx} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Краткое описание ситуации *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Опишите вашу ситуацию кратко..."
                ></textarea>
              </div>
              
              <div className="form-agreement">
                <input
                  type="checkbox"
                  id="confidential"
                  required
                />
                <label htmlFor="confidential">
                  Я соглашаюсь на обработку персональных данных и подтверждаю, 
                  что вся предоставленная информация будет защищена адвокатской тайной.
                </label>
              </div>
              
              <button type="submit" className="btn btn-primary btn-submit">
                Получить бесплатную консультацию
              </button>
              
              <p className="form-note">
                * Поля, отмеченные звездочкой, обязательны для заполнения
              </p>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-content {
          display: grid;
          gap: 60px;
        }
        
        .contact-info h3 {
          margin-bottom: 30px;
          color: #333;
        }
        
        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 40px;
        }
        
        .contact-card {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 12px;
          padding: 25px;
          text-decoration: none;
          color: inherit;
          border: 1px solid #eee;
          transition: all 0.3s ease;
        }
        
        .contact-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          border-color: #1e3a8a;
        }
        
        .contact-card-icon {
          font-size: 32px;
          margin-right: 20px;
          width: 60px;
          height: 60px;
          background: rgba(30, 58, 138, 0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .contact-card-content {
          flex: 1;
        }
        
        .contact-card-title {
          font-weight: 700;
          color: #333;
          font-size: 1.1rem;
          margin-bottom: 5px;
        }
        
        .contact-card-value {
          color: #1e3a8a;
          font-weight: 600;
          font-size: 1.2rem;
          margin-bottom: 5px;
        }
        
        .contact-card-hours {
          font-size: 14px;
          color: #666;
        }
        
        .contact-card-arrow {
          color: #999;
          font-size: 20px;
          font-weight: 300;
        }
        
        .consultation-process {
          background: linear-gradient(135deg, #1e3a8a 0%, #0d2b6b 100%);
          color: white;
          border-radius: 15px;
          padding: 30px;
        }
        
        .consultation-process h4 {
          color: white;
          margin-bottom: 20px;
          font-size: 1.3rem;
        }
        
        .process-steps {
          list-style: none;
          padding-left: 0;
          counter-reset: step;
        }
        
        .process-steps li {
          counter-increment: step;
          padding: 10px 0;
          padding-left: 40px;
          position: relative;
          margin-bottom: 10px;
        }
        
        .process-steps li:before {
          content: counter(step);
          position: absolute;
          left: 0;
          top: 10px;
          width: 24px;
          height: 24px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
        }
        
        .contact-form-container {
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
        }
        
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
        }
        
        .form-group label {
          font-weight: 600;
          margin-bottom: 8px;
          color: #333;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          font-family: 'Inter', sans-serif;
          transition: border 0.3s;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #1e3a8a;
          box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        .form-agreement {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
        }
        
        .form-agreement input[type="checkbox"] {
          margin-top: 4px;
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }
        
        .form-agreement label {
          font-size: 14px;
          color: #666;
          font-weight: normal;
          margin-bottom: 0;
        }
        
        .btn-submit {
          padding: 18px;
          font-size: 1.1rem;
          font-weight: 600;
        }
        
        .form-note {
          text-align: center;
          font-size: 14px;
          color: #666;
          margin-top: 15px;
        }
        
        @media (min-width: 992px) {
          .contact-content {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .contact-form-container {
            padding: 25px;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .consultation-process {
            padding: 25px;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;