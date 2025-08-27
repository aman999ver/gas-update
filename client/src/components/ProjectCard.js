import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  const { title, description, image, technologies, category, link, client, duration, status } = project;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleViewProject = (e) => {
    // Prevent card click when clicking the zoom button
    if (e.target.closest('.zoom-button')) {
      return;
    }
    
    // Always show project details modal when clicking the card
    setShowModal(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="card overflow-hidden group relative cursor-pointer"
        onClick={handleViewProject}
      >
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-secondary-100">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-secondary-200 border-t-secondary-600 rounded-full animate-spin"></div>
            </div>
          )}
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-secondary-600 text-white text-sm font-medium rounded-full">
              {category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-heading font-bold text-secondary-900 mb-3 group-hover:text-secondary-600 transition-colors duration-200">
            {title}
          </h3>
          
          <p className="text-secondary-600 mb-4 line-clamp-3">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
              >
                {tech}
                </span>
            ))}
          </div>

          {/* Action Button */}
          <div className="flex justify-between items-center">
            <button
              onClick={handleViewProject}
              className="text-secondary-600 hover:text-secondary-700 font-medium transition-colors duration-200"
            >
              View Details →
            </button>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="zoom-button w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center group-hover:bg-secondary-600 transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title="View full project details"
            >
              <svg className="w-4 h-4 text-secondary-600 group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Hover Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-secondary-500/5 to-secondary-600/5 rounded-xl opacity-0 transition-opacity duration-300"
          whileHover={{ opacity: 1 }}
        />
      </motion.div>

      {/* Project Details Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <img src={image} alt={title} className="w-full h-48 object-cover rounded-lg mb-4" />
              
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {client && (
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-white">Client:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-300">{client}</span>
                  </div>
                )}
                {duration && (
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-white">Duration:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-300">{duration}</span>
                  </div>
                )}
                {status && (
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-white">Status:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-300 capitalize">{status}</span>
                  </div>
                )}
              </div>
              
              <div className="mb-4">
                <span className="font-semibold text-gray-900 dark:text-white">Technologies:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {link && (
                <div className="flex space-x-3">
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-secondary-600 hover:bg-secondary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Visit Project →
                  </a>
                  <button
                    onClick={() => setShowModal(false)}
                    className="inline-block bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    Close
                  </button>
                </div>
              )}
              
              {!link && (
                <button
                  onClick={() => setShowModal(false)}
                  className="inline-block bg-secondary-600 hover:bg-secondary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Close
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default ProjectCard;
