import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { motion } from 'framer-motion';

const Home = () => {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices for optimal performance and user experience.',
      features: [
        'Responsive Design',
        'Progressive Web Apps',
        'E-commerce Solutions',
        'Content Management Systems'
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.',
      features: [
        'iOS & Android Development',
        'React Native Apps',
        'Flutter Applications',
        'App Store Optimization'
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      title: 'UI/UX Design',
      description: 'User-centered design solutions that create intuitive, engaging, and conversion-optimized digital experiences.',
      features: [
        'User Research & Testing',
        'Wireframing & Prototyping',
        'Visual Design Systems',
        'Usability Optimization'
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Software Consulting',
      description: 'Strategic technology consulting to help businesses make informed decisions and optimize their digital transformation.',
      features: [
        'Technology Strategy',
        'Architecture Planning',
        'Performance Optimization',
        'Security Audits'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      content: 'Genius Apps Solutions transformed our business with a custom web application that increased our efficiency by 300%. Their team is professional, innovative, and delivers exceptional results.',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=05a8c0&color=fff&size=150'
    },
    {
      name: 'Michael Chen',
      role: 'CTO, InnovateCorp',
      content: 'Working with Genius Apps was a game-changer for our mobile app development. They understood our vision perfectly and delivered a product that exceeded our expectations.',
      avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=05a8c0&color=fff&size=150'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Director, GrowthCo',
      content: 'The UI/UX design work from Genius Apps significantly improved our user engagement and conversion rates. Their attention to detail and user experience expertise is unmatched.',
      avatar: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=05a8c0&color=fff&size=150'
    }
  ];

  return (
    <div className="mobile-container">
      <Helmet>
        <title>Genius Apps Solutions - Your Digital Wings | Leading Software Development Company</title>
        <meta name="description" content="Leading software development company in Nepal specializing in custom web applications, mobile apps, cloud solutions, AI/ML, and digital transformation. Transform your business with cutting-edge technology solutions. Based in Biratnagar, Nepal serving clients globally." />
        <meta name="keywords" content="software development Nepal, web development Biratnagar, mobile app development, cloud solutions, AI machine learning, IT consulting, digital transformation, custom software, e-commerce development, SaaS solutions, React development, Node.js, MongoDB, Flutter, React Native, Nepal tech company" />
        <meta name="author" content="Genius Apps Solutions" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        
        {/* Favicon */}
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="shortcut icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Genius Apps Solutions - Your Digital Wings" />
        <meta property="og:description" content="Leading software development company in Nepal specializing in custom web applications, mobile apps, cloud solutions, AI/ML, and digital transformation." />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://geniusappssolutions.com/" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Genius Apps Solutions - Your Digital Wings" />
        <meta name="twitter:description" content="Leading software development company in Nepal specializing in custom web applications, mobile apps, cloud solutions, AI/ML, and digital transformation." />
        <meta name="twitter:image" content="/logo.png" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://geniusappssolutions.com/" />
        
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Genius Apps Solutions",
          "url": "https://geniusappssolutions.com",
          "description": "Leading software development company in Nepal specializing in web development, mobile apps, cloud solutions, AI/ML, and digital transformation services.",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://geniusappssolutions.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }
        `}
        </script>
      </Helmet>

      <Hero />

      {/* Services Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-900 mb-6">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              We offer comprehensive software development services to help businesses thrive in the digital age.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-900 mb-6">
                Why Choose <span className="text-gradient">Genius Apps</span>?
              </h2>
              <p className="text-xl text-secondary-600 mb-8">
                We combine technical expertise with business acumen to deliver solutions that drive real results.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-secondary-900 mb-2">Expert Team</h3>
                    <p className="text-secondary-600">Our developers, designers, and consultants are industry experts with years of experience.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-secondary-900 mb-2">Fast Delivery</h3>
                    <p className="text-secondary-600">We use agile methodologies to deliver high-quality solutions quickly and efficiently.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-secondary-900 mb-2">Quality Assurance</h3>
                    <p className="text-secondary-600">Every project undergoes rigorous testing to ensure reliability, security, and performance.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-3xl p-8 text-white">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-4">500+</div>
                  <div className="text-xl mb-2">Projects Completed</div>
                  <div className="text-white/90">Successfully delivered across various industries</div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
                  <div className="text-sm text-secondary-600">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-900 mb-6">
              What Our <span className="text-gradient">Clients Say</span>
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="text-secondary-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-secondary-900">{testimonial.name}</div>
                  <div className="text-sm text-secondary-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-secondary-500 to-secondary-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with innovative software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-secondary-600 hover:bg-gray-100 font-medium py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Started Today
              </a>
              <a
                href="/projects"
                className="border-2 border-white text-white hover:bg-white hover:text-secondary-600 font-medium py-4 px-8 rounded-lg transition-all duration-300"
              >
                View Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Genius Apps Solutions",
          "alternateName": "GAS",
          "url": "https://geniusappssolutions.com",
          "logo": "https://geniusappssolutions.com/logo.png",
          "image": "https://geniusappssolutions.com/logo.png",
          "description": "Leading software development company in Nepal specializing in custom web applications, mobile apps, cloud solutions, AI/ML, and digital transformation.",
          "foundingDate": "2020",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Biratnagar",
            "addressLocality": "Biratnagar",
            "addressRegion": "Province 1",
            "addressCountry": "NP",
            "postalCode": "56600"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+977-9706111422",
            "contactType": "customer service",
            "email": "info@geniusappssolutions.com",
            "availableLanguage": ["English", "Nepali"]
          },
          "sameAs": [
            "https://wa.me/9779706111422",
            "https://www.linkedin.com/company/genius-apps-solutions/",
            "https://www.facebook.com/people/Genius-Apps-Solutions/61576325488631/",
            "https://www.instagram.com/genius_apps_solutions.np/"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Software Development Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Web Development",
                  "description": "Custom web applications built with modern technologies"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Mobile App Development",
                  "description": "Native and cross-platform mobile applications"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "UI/UX Design",
                  "description": "User-centered design solutions"
                }
              }
            ]
          },
          "areaServed": ["NP", "US", "UK", "AU", "CA"],
          "serviceArea": {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 26.4616,
              "longitude": 87.2910
            },
            "geoRadius": "50000"
          }
        })}
      </script>
    </div>
  );
};

export default Home;
