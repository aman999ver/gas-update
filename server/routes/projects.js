const express = require('express');
const Project = require('../models/Project');
const router = express.Router();

// GET /api/projects - Get all projects with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      status = 'completed',
      featured,
      search,
      sortBy = 'order',
      sortOrder = 'asc'
    } = req.query;

    // Build query
    const query = {};
    
    if (category) query.category = category;
    if (status) query.status = status;
    if (featured !== undefined) query.featured = featured === 'true';
    
    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const projects = await Project.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    // Get total count
    const total = await Project.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        projects,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalProjects: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch projects'
    });
  }
});

// GET /api/projects/featured - Get featured projects
router.get('/featured', async (req, res) => {
  try {
    const { limit = 6 } = req.query;
    
    const projects = await Project.getFeatured(parseInt(limit));
    
    res.json({
      status: 'success',
      data: projects
    });

  } catch (error) {
    console.error('Error fetching featured projects:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch featured projects'
    });
  }
});

// GET /api/projects/categories - Get all project categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Project.distinct('category');
    
    res.json({
      status: 'success',
      data: categories
    });

  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch categories'
    });
  }
});

// GET /api/projects/technologies - Get all technologies used
router.get('/technologies', async (req, res) => {
  try {
    const technologies = await Project.distinct('technologies');
    
    res.json({
      status: 'success',
      data: technologies.sort()
    });

  } catch (error) {
    console.error('Error fetching technologies:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch technologies'
    });
  }
});

// GET /api/projects/stats - Get project statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await Project.getStats();
    
    res.json({
      status: 'success',
      data: stats
    });

  } catch (error) {
    console.error('Error fetching project stats:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch project statistics'
    });
  }
});

// GET /api/projects/:id - Get specific project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).select('-__v');
    
    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      data: project
    });

  } catch (error) {
    console.error('Error fetching project:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid project ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch project'
    });
  }
});

// POST /api/projects - Create new project (admin only)
router.post('/', async (req, res) => {
  try {
    // In a real application, you would add authentication middleware here
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized access'
      });
    }

    const project = new Project(req.body);
    await project.save();

    res.status(201).json({
      status: 'success',
      message: 'Project created successfully',
      data: project
    });

  } catch (error) {
    console.error('Error creating project:', error);
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to create project'
    });
  }
});

// PUT /api/projects/:id - Update project (admin only)
router.put('/:id', async (req, res) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized access'
      });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Project updated successfully',
      data: project
    });

  } catch (error) {
    console.error('Error updating project:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid project ID'
      });
    }

    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to update project'
    });
  }
});

// PATCH /api/projects/:id/featured - Toggle featured status (admin only)
router.patch('/:id/featured', async (req, res) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized access'
      });
    }

    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    await project.toggleFeatured();

    res.json({
      status: 'success',
      message: `Project ${project.featured ? 'marked as' : 'removed from'} featured`,
      data: project
    });

  } catch (error) {
    console.error('Error toggling featured status:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid project ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to update featured status'
    });
  }
});

// DELETE /api/projects/:id - Delete project (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized access'
      });
    }

    const project = await Project.findByIdAndDelete(req.params.id);
    
    if (!project) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting project:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid project ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to delete project'
    });
  }
});

module.exports = router;
