import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Projects', icon: '🚀' },
    { id: 'Web Development', name: 'Web Development', icon: '🌐' },
    { id: 'Mobile App Development', name: 'Mobile App Development', icon: '📱' },
    { id: 'UI/UX Design', name: 'UI/UX Design', icon: '🎨' },
    { id: 'E-commerce', name: 'E-commerce', icon: '🛒' },
    { id: 'SaaS', name: 'SaaS', icon: '☁️' },
    { id: 'Portfolio', name: 'Portfolio', icon: '💼' },
    { id: 'Other', name: 'Other', icon: '🔧' }
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, filter, searchTerm]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/projects');
      
      if (response.ok) {
        const result = await response.json();
        // Handle the nested response structure from the API
        const projectsData = result.data?.projects || result.projects || result;
        setProjects(Array.isArray(projectsData) ? projectsData : []);
      } else {
        setError('Failed to fetch projects');
        setProjects([]);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    if (!Array.isArray(projects)) {
      setFilteredProjects([]);
      return;
    }

    let filtered = projects;

    // Apply category filter
    if (filter !== 'all') {
      filtered = filtered.filter(project => project.category === filter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  };

  const handleFilterChange = (categoryId) => {
    setFilter(categoryId);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="mobile-container">
      <Helmet>
        <title>Our Projects - Genius Apps Solutions | Portfolio</title>
        <meta name="description" content="Explore our portfolio of successful projects across web development, mobile apps, UI/UX design, and more. See how we've helped businesses transform their digital presence." />
        <meta name="keywords" content="portfolio, projects, web development, mobile apps, UI/UX design, software projects, case studies" />
        <meta property="og:title" content="Our Projects - Genius Apps Solutions" />
        <meta property="og:description" content="Explore our portfolio of successful projects and see how we've helped businesses transform their digital presence." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://geniusappssolutions.com/projects" />
        <link rel="canonical" href="https://geniusappssolutions.com/projects" />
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
                  Our Portfolio
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Our Success Stories
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Discover how we've helped businesses transform their digital presence with innovative solutions and cutting-edge technology.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter and Search Section */}
        <section className="py-16">
          <div className="container-custom">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
                Explore Our Work
              </h2>
              
              {/* Category Filters - Mobile Dropdown, Desktop Buttons */}
              <div className="mb-8">
                {/* Mobile Dropdown */}
                <div className="lg:hidden">
                  <select
                    value={filter}
                    onChange={(e) => handleFilterChange(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent dark:text-white text-gray-700 dark:text-gray-300"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Desktop Buttons */}
                <div className="hidden lg:flex flex-wrap justify-center gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleFilterChange(category.id)}
                      className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                        filter === category.id
                          ? 'bg-secondary-500 text-white shadow-lg'
                          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-secondary-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar */}
              <div className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full px-4 py-3 pl-12 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent dark:text-white dark:placeholder-gray-400 transition-colors"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg animate-pulse">
                    <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-t-xl"></div>
                    <div className="p-6">
                      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-red-500 text-xl mb-4">❌</div>
                <p className="text-gray-600 dark:text-gray-400">{error}</p>
                <button
                  onClick={fetchProjects}
                  className="mt-4 bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No projects found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {searchTerm ? `No projects match "${searchTerm}"` : 'No projects available yet.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Results Count */}
            {!loading && !error && (
              <div className="text-center mt-8 text-gray-600 dark:text-gray-400">
                Showing {filteredProjects.length} of {projects.length} projects
              </div>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Project Success Metrics
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our track record speaks for itself. Here's what we've achieved together with our clients.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: projects.length, label: 'Projects Completed', icon: '✅' },
                { number: '98%', label: 'Client Satisfaction', icon: '😊' },
                { number: '24/7', label: 'Support Available', icon: '🔄' },
                { number: '5+', label: 'Years Experience', icon: '⭐' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-secondary-500 dark:text-secondary-400 mb-2">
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
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's create something amazing together. Contact us to discuss your project requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-white text-secondary-600 hover:bg-gray-100 font-medium py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Get Started Today
                </a>
                <a
                  href="/services"
                  className="border-2 border-white text-white hover:bg-white hover:text-secondary-600 font-medium py-4 px-8 rounded-lg transition-all duration-300"
                >
                  View Our Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
