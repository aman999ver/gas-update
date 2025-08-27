import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

const About = () => {
  const coreValues = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'We constantly push boundaries to deliver cutting-edge solutions that keep our clients ahead of the curve.'
    },
    {
      icon: '💎',
      title: 'Quality',
      description: 'Every line of code, every design element, and every solution is crafted with meticulous attention to detail.'
    },
    {
      icon: '🤝',
      title: 'Partnership',
      description: 'We believe in building long-term relationships with our clients, working as an extension of their team.'
    },
    {
      icon: '⚡',
      title: 'Agility',
      description: 'We adapt quickly to changing requirements and deliver solutions faster than traditional development cycles.'
    }
  ];

  const stats = [
    { number: '100+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '99%', label: 'Client Satisfaction' }
  ];

  return (
    <div className="mobile-container">
      <Helmet>
        <title>About Us - Genius Apps Solutions | Your Digital Wings</title>
        <meta name="description" content="Learn about Genius Apps Solutions - a leading software development company that transforms businesses through innovative technology solutions. We are your digital wings." />
        <meta name="keywords" content="about us, software development company, web development, mobile apps, IT solutions, technology company" />
        <meta property="og:title" content="About Us - Genius Apps Solutions" />
        <meta property="og:description" content="Discover how we help businesses soar with innovative technology solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://geniusappssolutions.com/about" />
        <link rel="canonical" href="https://geniusappssolutions.com/about" />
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
                  About Our Company
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                We Are Your Digital Wings
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Empowering businesses through innovative technology solutions. We transform ideas into powerful digital experiences that drive growth and success.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Transforming Businesses Through Technology
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Founded with a vision to democratize technology, Genius Apps Solutions has been at the forefront 
                  of digital transformation for businesses of all sizes. We believe that every company deserves 
                  access to world-class software solutions.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Our team of passionate developers, designers, and strategists work together to create solutions 
                  that not only meet current needs but also anticipate future challenges. We're committed to 
                  delivering excellence in every project we undertake.
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Our Mission</h4>
                    <p className="text-gray-600 dark:text-gray-300">To empower businesses with innovative technology solutions</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-100 dark:bg-secondary-900/20 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      Why Choose Us?
                    </h3>
                    <ul className="space-y-3">
                      {[
                        'Cutting-edge technology stack',
                        'Agile development methodology',
                        '24/7 support and maintenance',
                        'Scalable and secure solutions',
                        'Competitive pricing',
                        'Fast turnaround times'
                      ].map((item, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-5 h-5 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-secondary-500 dark:text-secondary-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Impact Statistics */}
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
                Our Impact in Numbers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We've helped businesses achieve remarkable results through our technology solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-secondary-500 dark:text-secondary-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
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
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                These principles guide everything we do and shape the solutions we deliver
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-secondary-200 dark:hover:border-secondary-700"
                >
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
          <div className="container-custom text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
                Let's discuss how our technology solutions can help your business soar to new heights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="btn-outline bg-white/10 border-white/30 text-white hover:bg-white hover:text-secondary-500">
                  Get Started
                </a>
                <a href="/services" className="btn-primary">
                  View Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
