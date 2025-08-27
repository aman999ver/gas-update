const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

// POST /api/contact - Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, company, phone, service, message } = req.body;

    // Basic validation
    if (!name || !email || !service || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide all required fields: name, email, service, and message'
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid email address'
      });
    }

    // Create new contact
    const contact = new Contact({
      name,
      email,
      company,
      phone,
      service,
      message,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    });

    await contact.save();

    // Log the contact submission
    console.log(`New contact form submitted by ${name} (${email}) for ${service}`);

    res.status(201).json({
      status: 'success',
      message: 'Thank you for your message! We will get back to you soon.',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        service: contact.service,
        submittedAt: contact.createdAt
      }
    });

  } catch (error) {
    console.error('Contact form submission error:', error);
    
    // Handle validation errors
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
      message: 'Failed to submit contact form. Please try again later.'
    });
  }
});

// GET /api/contact - Get all contacts (admin only)
router.get('/', async (req, res) => {
  try {
    // In a real application, you would add authentication middleware here
    // For now, we'll add a simple API key check
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized access'
      });
    }

    const { page = 1, limit = 10, status, service, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Build query
    const query = {};
    if (status) query.status = status;
    if (service) query.service = service;

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const contacts = await Contact.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    // Get total count
    const total = await Contact.countDocuments(query);

    res.json({
      status: 'success',
      data: {
        contacts,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalContacts: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch contacts'
    });
  }
});

// GET /api/contact/stats - Get contact statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await Contact.getStats();
    
    res.json({
      status: 'success',
      data: stats
    });

  } catch (error) {
    console.error('Error fetching contact stats:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch contact statistics'
    });
  }
});

// GET /api/contact/:id - Get specific contact
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).select('-__v');
    
    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact not found'
      });
    }

    res.json({
      status: 'success',
      data: contact
    });

  } catch (error) {
    console.error('Error fetching contact:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid contact ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch contact'
    });
  }
});

// PATCH /api/contact/:id - Update contact status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status || !['new', 'in-progress', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a valid status'
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).select('-__v');

    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Contact status updated successfully',
      data: contact
    });

  } catch (error) {
    console.error('Error updating contact:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid contact ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to update contact'
    });
  }
});

// DELETE /api/contact/:id - Delete contact
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        status: 'error',
        message: 'Contact not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Contact deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting contact:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid contact ID'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Failed to delete contact'
    });
  }
});

module.exports = router;
