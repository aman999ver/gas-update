import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📍',
      title: 'Our Location',
      details: 'Biratnagar, Nepal - Heart of Eastern Nepal',
      action: 'Get Directions'
    },
    {
      icon: '📧',
      title: 'Email Us',
      details: 'info@geniusappssolutions.com',
      action: 'Send Email'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: '+977 9706111422',
      action: 'Call Now'
    },
    {
      icon: '⏰',
      title: 'Business Hours',
      details: 'Sunday - Friday: 9:00 AM - 6:00 PM NPT',
      action: 'Schedule Meeting'
    }
  ];

  const socialLinks = [
    { 
      name: 'WhatsApp', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      ),
      url: 'http://wa.me/9779706111422', 
      color: 'hover:bg-green-500' 
    },
    { 
      name: 'LinkedIn', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.047-1.032-3.047-1.032 0-1.26 1.317-1.26 3.047v5.569h-3.554V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      url: 'https://www.linkedin.com/company/genius-apps-solutions/', 
      color: 'hover:bg-blue-600' 
    },
    { 
      name: 'Facebook', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      url: 'https://www.facebook.com/people/Genius-Apps-Solutions/61576325488631/', 
      color: 'hover:bg-blue-700' 
    },
    { 
      name: 'Instagram', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      url: 'https://www.instagram.com/genius_apps_solutions.np/', 
      color: 'hover:bg-pink-600' 
    }
  ];

  return (
    <div className="mobile-container">
      <Helmet>
        <title>Contact Us - Genius Apps Solutions | Get In Touch</title>
        <meta name="description" content="Get in touch with Genius Apps Solutions in Biratnagar, Nepal. Contact us for software development services, project inquiries, or general questions. We're here to help bring your ideas to life." />
        <meta name="keywords" content="contact us, software development contact, web development inquiry, mobile app development contact, IT consulting contact, Nepal, Biratnagar" />
        <meta property="og:title" content="Contact Us - Genius Apps Solutions" />
        <meta property="og:description" content="Ready to start your project? Contact us today for a free consultation and quote." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://geniusappssolutions.com/contact" />
        <link rel="canonical" href="https://geniusappssolutions.com/contact" />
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
                  📍 Biratnagar, Nepal
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Get In Touch
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Ready to transform your business with innovative technology solutions? Let's discuss your project and how we can help bring your vision to life.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="py-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 p-8 relative overflow-hidden border border-gray-100 dark:border-gray-700">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-100 dark:bg-secondary-900/20 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 relative z-10">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8 relative z-10">
                    Fill out the form below and we'll get back to you within 24 hours. We're excited to hear about your project!
                  </p>
                  <ContactForm />
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    Contact Information
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                    We're here to help and answer any questions you might have. We look forward to hearing from you.
                  </p>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 hover:border-secondary-200 dark:hover:border-secondary-700"
                    >
                      <div className="flex items-start">
                        <div className="text-3xl mr-4 group-hover:scale-110 transition-transform duration-300">{info.icon}</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            {info.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-3">
                            {info.details}
                          </p>
                          <button className="text-secondary-500 dark:text-secondary-400 font-semibold hover:text-secondary-600 dark:hover:text-secondary-300 transition-colors">
                            {info.action}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="bg-secondary-500 rounded-xl p-8 text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                    <p className="text-gray-100 mb-6">
                      Stay updated with our latest projects, industry insights, and company news.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={index}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className={`flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${social.color}`}
                        >
                          <span className="text-xl">{social.icon}</span>
                          <span className="font-medium">{social.name}</span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Find Us
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Visit our office in the heart of Biratnagar, Nepal, where creativity meets technology and innovation thrives.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700"
            >
              <div className="relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d892.9540869057569!2d87.29228122849644!3d26.461648199152656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef750020355a61%3A0x576ed5cb08cd3810!2sGenius%20Apps%20Solutions!5e0!3m2!1sen!2snp!4v1756287700989!5m2!1sen!2snp" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Genius Apps Solutions Location - Biratnagar, Nepal"
                  className="w-full"
                ></iframe>
                
                {/* Map Overlay Info */}
                <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700 max-w-xs">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Genius Apps Solutions</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">📍 Biratnagar, Nepal</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">📞 +977 9706111422</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">📧 info@geniusappssolutions.com</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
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
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Get quick answers to common questions about our services and process.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  question: 'How quickly can you start my project?',
                  answer: 'We typically begin projects within 1-2 weeks after the initial consultation and project planning phase. The exact timeline depends on project complexity and current workload.'
                },
                {
                  question: 'What is your typical project timeline?',
                  answer: 'Project timelines vary based on scope and complexity. Simple websites take 4-6 weeks, while complex applications can take 3-6 months. We\'ll provide a detailed timeline during planning.'
                },
                {
                  question: 'Do you provide ongoing support after launch?',
                  answer: 'Yes! We offer various support and maintenance packages to ensure your solution continues running optimally. This includes updates, security patches, and technical support.'
                },
                {
                  question: 'Can you work with my existing team?',
                  answer: 'Absolutely! We\'re experienced in collaborating with in-house teams and can work alongside your developers, designers, and project managers to ensure seamless integration.'
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 p-8 border border-gray-100 dark:border-gray-700 hover:border-secondary-200 dark:hover:border-secondary-700 group"
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-secondary-500 dark:group-hover:text-secondary-400 transition-colors">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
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
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
                Don't wait to transform your business. Contact us today for a free consultation and project estimate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-outline bg-white/10 border-white/30 text-white hover:bg-white hover:text-secondary-500">
                  Schedule a Call
                </button>
                <button className="btn-primary">
                  Start Your Project
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
