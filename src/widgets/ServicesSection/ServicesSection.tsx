import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../shared/ui';
import { Button } from '../../shared/ui';
import { CreditCard, Smartphone, Globe, Shield, Zap, Headphones } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: CreditCard,
      title: 'Прием платежей',
      description: 'Принимайте платежи картами Visa, MasterCard, МИР',
      features: ['Онлайн и офлайн платежи', 'Мобильные платежи', 'QR-коды', 'Автоплатежи'],
      price: 'от 2.5%',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Smartphone,
      title: 'Мобильные платежи',
      description: 'Интеграция с Apple Pay, Google Pay, Samsung Pay',
      features: ['Быстрые платежи', 'Биометрия', 'NFC технологии', 'Push-уведомления'],
      price: 'от 2.8%',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Globe,
      title: 'Международные переводы',
      description: 'Переводы в страны СНГ и дальнее зарубежье',
      features: ['SWIFT переводы', 'SEPA платежи', 'Криптовалюты', 'Мультивалютность'],
      price: 'от 1.5%',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Shield,
      title: 'Безопасность',
      description: 'Защита от мошенничества и кибератак',
      features: ['3D Secure', 'Fraud detection', 'PCI DSS', 'Шифрование'],
      price: 'включено',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Zap,
      title: 'API интеграция',
      description: 'Простая интеграция с вашим сайтом или приложением',
      features: ['REST API', 'Webhooks', 'SDK', 'Документация'],
      price: 'бесплатно',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Headphones,
      title: 'Техподдержка',
      description: 'Круглосуточная поддержка на русском языке',
      features: ['24/7 поддержка', 'Персональный менеджер', 'Telegram чат', 'Телефон'],
      price: 'включено',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-secondary-50/30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="gradient-text">Наши услуги</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Полный спектр платежных решений для вашего бизнеса. 
            Выгодные тарифы и индивидуальные условия для каждого клиента.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Price badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r ${service.color} text-white text-sm font-semibold`}>
                  {service.price}
                </div>

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <service.icon size={32} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Готовы начать работу?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Получите персональное предложение и начните принимать платежи уже сегодня
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={scrollToContact}
                className="bg-white text-primary-600 hover:bg-gray-100"
              >
                Получить предложение
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary-600"
              >
                Скачать прайс-лист
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
