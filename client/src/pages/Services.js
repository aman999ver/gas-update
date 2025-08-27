import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices. From simple websites to complex enterprise solutions.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Cross-browser Compatible'],
      price: 'Starting from $2,500'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android. We build apps that users love to use.',
      features: ['Native iOS & Android', 'Cross-platform Solutions', 'App Store Optimization', 'Push Notifications'],
      price: 'Starting from $5,000'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions. We help you leverage the power of cloud computing.',
      features: ['AWS/Azure/GCP', 'Serverless Architecture', 'Auto-scaling', 'Cost Optimization'],
      price: 'Starting from $1,500'
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions that learn and adapt. From chatbots to predictive analytics, we make AI work for your business.',
      features: ['Chatbots & NLP', 'Predictive Analytics', 'Computer Vision', 'Recommendation Systems'],
      price: 'Starting from $8,000'
    }
  ];

  const technologies = [
    { name: 'React', icon: '⚛️', category: 'Frontend' },
    { name: 'Node.js', icon: '🟢', category: 'Backend' },
    { name: 'Python', icon: '🐍', category: 'Backend' },
    { name: 'Flutter', icon: '📱', category: 'Mobile' },
    { name: 'AWS', icon: '☁️', category: 'Cloud' },
    { name: 'MongoDB', icon: '🍃', category: 'Database' },
    { name: 'Docker', icon: '🐳', category: 'DevOps' },
    { name: 'TensorFlow', icon: '🧠', category: 'AI/ML' }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements, understand your business goals, and create a comprehensive project plan.',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our designers create wireframes and prototypes to visualize the user experience and interface.',
      icon: '✏️'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our expert developers bring your vision to life using the latest technologies and best practices.',
      icon: '💻'
    },
    {
      step: '04',
      title: 'Testing & Quality Assurance',
      description: 'Rigorous testing ensures your solution is bug-free, secure, and performs optimally.',
      icon: '✅'
    },
    {
      step: '05',
      title: 'Deployment & Launch',
      description: 'We deploy your solution to production and ensure everything runs smoothly.',
      icon: '🚀'
    },
    {
      step: '06',
      title: 'Support & Maintenance',
      description: 'Ongoing support and maintenance to keep your solution up-to-date and running perfectly.',
      icon: '🔧'
    }
  ];

  return (
    <div className="mobile-container">
      <Helmet>
        <title>Our Services - Genius Apps Solutions | Digital Wings</title>
        <meta name="description" content="Explore our comprehensive software development services including web development, mobile apps, cloud solutions, and AI/ML. We are your digital wings." />
        <meta name="keywords" content="web development, mobile app development, cloud solutions, AI machine learning, software development services" />
        <meta property="og:title" content="Our Services - Genius Apps Solutions" />
        <meta property="og:description" content="Comprehensive software development services to transform your business." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://geniusappssolutions.com/services" />
        <link rel="canonical" href="https://geniusappssolutions.com/services" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white dark:from-black dark:via-gray-900 dark:to-black">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-gray-800 via-gray-900 to-black relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-hero-pattern opacity-20"></div>
          <div className="absolute top-20 left-10 w-32 h-32 bg-secondary-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-secondary-500/20 rounded-full blur-3xl"></div>
          
          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <span className="bg-secondary-500/20 backdrop-blur-sm text-secondary-300 px-6 py-2 rounded-full text-sm font-medium border border-secondary-400/30">
                  Our Services
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Comprehensive Digital Solutions
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                From web development to AI solutions, we provide end-to-end digital services that transform your business and drive innovation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                What We Offer
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Our comprehensive range of services covers every aspect of modern software development
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  price={service.price}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Development Process
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A proven methodology that ensures quality, transparency, and successful project delivery
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-secondary-200 dark:hover:border-secondary-700 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-secondary-100 dark:bg-secondary-900/20 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl">{step.icon}</div>
                      <span className="text-2xl font-bold text-secondary-500 dark:text-secondary-400">
                        {step.step}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Technologies We Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-secondary-200 dark:hover:border-secondary-700 group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">
                    {tech.category}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-secondary-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold text-white mb-6">
                  Why Choose Genius Apps Solutions?
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      icon: '🎯',
                      title: 'Expert Team',
                      description: 'Our developers have years of experience and stay updated with the latest technologies.'
                    },
                    {
                      icon: '⚡',
                      title: 'Fast Delivery',
                      description: 'We follow agile methodologies to deliver projects on time and within budget.'
                    },
                    {
                      icon: '🛡️',
                      title: 'Quality Assurance',
                      description: 'Rigorous testing and quality checks ensure your solution is bug-free and secure.'
                    },
                    {
                      icon: '📞',
                      title: '24/7 Support',
                      description: 'Round-the-clock support to ensure your solution runs smoothly at all times.'
                    }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{feature.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-100">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="text-6xl mb-4">🚀</div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Ready to Get Started?
                  </h3>
                  <p className="text-gray-100 mb-6">
                    Let's discuss your project requirements and create something amazing together.
                  </p>
                  <a href="/contact" className="btn-outline bg-white/10 border-white/30 text-white hover:bg-white hover:text-secondary-500">
                    Start Your Project
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
