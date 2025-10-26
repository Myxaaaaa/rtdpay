import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../shared/ui';
import { Globe, Shield, Zap, Users, TrendingUp, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const features = [
    {
      icon: Globe,
      title: 'Работаем по всему СНГ',
      description: 'Обслуживаем клиентов из России, Казахстана, Беларуси, Узбекистана и других стран СНГ',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Выгодные условия',
      description: 'Предоставляем конкурентные процентные ставки от 2.5% за транзакцию',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Zap,
      title: 'Быстрое подключение',
      description: 'Интеграция за 1-3 дня. Простой API и подробная документация',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Users,
      title: 'Персональный менеджер',
      description: 'Каждому клиенту назначается персональный менеджер для решения вопросов',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: TrendingUp,
      title: 'Растущий бизнес',
      description: 'За 3 года работы обработали более 1.5 млн транзакций на сумму свыше 50 млрд рублей',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: Award,
      title: 'Надежность',
      description: '99.9% uptime, круглосуточная техническая поддержка, страхование операций',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  const stats = [
    { value: '15+', label: 'Стран СНГ', description: 'География работы' },
    { value: '2.5%', label: 'От ставка', description: 'За транзакцию' },
    { value: '24/7', label: 'Поддержка', description: 'Техническая помощь' },
    { value: '99.9%', label: 'Uptime', description: 'Стабильность работы' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="gradient-text">О компании RtdPay</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Мы — ведущая платформа для платежей и процессинга в странах СНГ. 
            Наша миссия — сделать финансовые операции простыми, быстрыми и доступными для каждого бизнеса.
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-gray-800 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-600">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 group">
                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <feature.icon size={32} />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-gray-700 font-medium text-lg">
                Готовы начать работу? Подключение займет всего несколько минут!
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
