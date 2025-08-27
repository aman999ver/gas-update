import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ service, icon, title, description, features, price, index }) => {
  // Handle both old service object and new individual props
  const serviceData = service || { icon, title, description, features, price };
  const { icon: iconProp, title: titleProp, description: descriptionProp, features: featuresProp, price: priceProp } = serviceData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: (index || 0) * 0.1 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-dark-800 rounded-xl shadow-lg hover:shadow-xl dark:shadow-dark-900/50 transition-all duration-300 p-8 h-full flex flex-col relative overflow-hidden border border-gray-100 dark:border-dark-700 hover:border-secondary-200 dark:hover:border-secondary-700"
    >
      {/* Icon */}
      <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center mb-6 text-3xl">
        {iconProp}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        {titleProp}
      </h3>

      {/* Description */}
      <p className="text-gray-700 dark:text-gray-300 mb-6 flex-grow">
        {descriptionProp}
      </p>

      {/* Price */}
      {priceProp && (
        <div className="mb-6">
          <span className="text-lg font-semibold text-secondary-500 dark:text-secondary-400">{priceProp}</span>
        </div>
      )}

      {/* Features */}
      <ul className="space-y-3">
        {featuresProp && featuresProp.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <div className="w-5 h-5 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 text-secondary-500 dark:text-secondary-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Hover Effect */}
      <motion.div
        className="absolute inset-0 bg-secondary-50/50 dark:bg-secondary-900/10 rounded-xl opacity-0 transition-opacity duration-300"
        whileHover={{ opacity: 1 }}
      />
    </motion.div>
  );
};

export default ServiceCard;
