
import { useState } from 'react';

const Experience = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const cases = [
    {
      id: 1,
      title: 'Дело о наследстве',
      category: 'civil',
      description: 'Вернули права на квартиру стоимостью 25 млн рублей',
      client: 'Физическое лицо',
      result: 'Полная победа',
      details: 'Оспорили завещание, признали недействительным, восстановили права законного наследника.'
    },
    {
      id: 2,
      title: 'Арбитражный спор',
      category: 'arbitration',
      description: 'Взыскание 15 млн рублей с контрагента',
      client: 'ООО "СтройТех"',
      result: 'Частичная победа',
      details: 'Добились взыскания основной суммы долга и процентов за пользование чужими денежными средствами.'
    },
    {
      id: 3,
      title: 'Уголовное дело',
      category: 'criminal',
      description: 'Защита по ст. 159 УК РФ (мошенничество)',
      client: 'Физическое лицо',
      result: 'Оправдательный приговор',
      details: 'Доказали отсутствие состава преступления, клиент полностью оправдан.'
    },
    {
      id: 4,
      title: 'Жилищный спор',
      category: 'civil',
      description: 'Признание права собственности',
      client: 'Физическое лицо',
      result: 'Полная победа',
      details: 'Признали право собственности на самовольную постройку через суд.'
    },
  ];

  const categories = [
    { id: 'all', name: 'Все дела' },
    { id: 'civil', name: 'Гражданские' },
    { id: 'arbitration', name: 'Арбитражные' },
    { id: 'criminal', name: 'Уголовные' },
  ];

  const filteredCases = activeCategory === 'all' 
    ? cases 
    : cases.filter(caseItem => caseItem.category === activeCategory);

  return (
    <section id="experience" className="bg-gray-50 py-20">
      <div className="section-container">
        <h2 className="section-title">Судебная практика</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12 text-lg">
          Реальные дела из практики (конфиденциальная информация изменена)
        </p>
        
        {/* Фильтры */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-navy text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Кейсы */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredCases.map((caseItem) => (
            <div key={caseItem.id} className="card overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                      caseItem.category === 'civil' 
                        ? 'bg-blue-100 text-blue-800'
                        : caseItem.category === 'arbitration'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {caseItem.category === 'civil' ? 'Гражданское' : 
                       caseItem.category === 'arbitration' ? 'Арбитражное' : 'Уголовное'}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{caseItem.title}</h3>
                  </div>
                  <div className={`text-right ${
                    caseItem.result === 'Полная победа' 
                      ? 'text-green-600' 
                      : caseItem.result === 'Частичная победа'
                      ? 'text-yellow-600'
                      : 'text-burgundy'
                  }`}>
                    <div className="text-sm font-medium">{caseItem.result}</div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{caseItem.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Клиент:</div>
                  <div className="font-medium">{caseItem.client}</div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="text-sm text-gray-500 mb-2">Суть дела:</div>
                  <p className="text-gray-700">{caseItem.details}</p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500">
                    Срок рассмотрения: 3-6 месяцев
                  </div>
                  <button className="text-navy hover:text-navy/80 font-medium">
                    Подробнее →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Предупреждение о конфиденциальности */}
        <div className="mt-12 bg-white border border-gray-300 rounded-xl p-6">
          <div className="flex items-start">
            <div className="text-burgundy mr-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Конфиденциальность</h4>
              <p className="text-gray-600">
                Все представленные дела приведены с измененными данными в целях сохранения 
                адвокатской тайны. Реальные имена, суммы и детали не разглашаются.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;