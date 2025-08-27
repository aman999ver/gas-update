const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

async function initSampleProjects() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://geniusappsolu:sslj@cluster0.dqkklnk.mongodb.net/gas?retryWrites=true&w=majority&appName=Cluster0', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');

    // Check if projects already exist
    const existingProjects = await Project.countDocuments();
    
    if (existingProjects > 0) {
      console.log(`${existingProjects} projects already exist. Skipping sample data creation.`);
      process.exit(0);
    }

    // Sample projects data
    const sampleProjects = [
      {
        title: 'E-Commerce Platform',
        description: 'A modern e-commerce solution with advanced features like real-time inventory, payment processing, and analytics dashboard. Built with React, Node.js, and MongoDB.',
        shortDescription: 'Modern e-commerce platform with real-time inventory and payment processing',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
        category: 'E-commerce',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        client: 'Fashion Retail Co.',
        status: 'completed',
        featured: true,
        order: 1
      },
      {
        title: 'Food Delivery App',
        description: 'Cross-platform mobile application for food delivery with real-time tracking, payment integration, and restaurant management system.',
        shortDescription: 'Cross-platform food delivery app with real-time tracking',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
        category: 'Mobile App Development',
        technologies: ['Flutter', 'Firebase', 'Google Maps', 'PayPal'],
        client: 'QuickBite',
        status: 'completed',
        featured: true,
        order: 2
      },
      {
        title: 'Corporate Website',
        description: 'Professional corporate website with modern design, SEO optimization, and content management system. Features responsive design and fast loading.',
        shortDescription: 'Professional corporate website with SEO optimization',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        category: 'Web Development',
        technologies: ['Next.js', 'Tailwind CSS', 'Strapi', 'Vercel'],
        client: 'Business Solutions',
        status: 'completed',
        featured: false,
        order: 3
      },
      {
        title: 'Fitness Tracking App',
        description: 'Mobile fitness application with workout tracking, progress monitoring, and social features. Includes health data integration.',
        shortDescription: 'Mobile fitness app with workout tracking and social features',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
        category: 'Mobile App Development',
        technologies: ['React Native', 'Redux', 'HealthKit', 'Firebase'],
        client: 'FitLife',
        status: 'completed',
        featured: false,
        order: 4
      },
      {
        title: 'UI/UX Design System',
        description: 'Comprehensive design system for a fintech company including component library, style guide, and design tokens.',
        shortDescription: 'Comprehensive design system for fintech company',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
        category: 'UI/UX Design',
        technologies: ['Figma', 'Storybook', 'Design Tokens', 'Prototyping'],
        client: 'FinTech Solutions',
        status: 'completed',
        featured: true,
        order: 5
      },
      {
        title: 'SaaS Dashboard',
        description: 'Enterprise SaaS dashboard with advanced analytics, user management, and real-time data visualization.',
        shortDescription: 'Enterprise SaaS dashboard with advanced analytics',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        category: 'SaaS',
        technologies: ['Vue.js', 'D3.js', 'Node.js', 'PostgreSQL'],
        client: 'DataCorp',
        status: 'completed',
        featured: false,
        order: 6
      }
    ];

    // Insert sample projects
    for (const project of sampleProjects) {
      const newProject = new Project(project);
      await newProject.save();
      console.log(`Created project: ${project.title}`);
    }

    console.log('Sample projects created successfully!');
    console.log(`Total projects created: ${sampleProjects.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating sample projects:', error);
    process.exit(1);
  }
}

initSampleProjects();
