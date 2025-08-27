const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  shortDescription: {
    type: String,
    required: [true, 'Short description is required'],
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  image: {
    type: String,
    required: [true, 'Project image is required'],
    trim: true
  },
  images: [{
    type: String,
    trim: true
  }],
  technologies: [{
    type: String,
    trim: true,
    maxlength: [50, 'Technology name cannot exceed 50 characters']
  }],
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: [
      'Web Development',
      'Mobile App Development',
      'UI/UX Design',
      'E-commerce',
      'SaaS',
      'Portfolio',
      'Other'
    ]
  },
  client: {
    type: String,
    trim: true,
    maxlength: [100, 'Client name cannot exceed 100 characters']
  },
  link: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please provide a valid URL'
    }
  },
  github: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/github\.com\/.+/.test(v);
      },
      message: 'Please provide a valid GitHub URL'
    }
  },
  features: [{
    type: String,
    trim: true,
    maxlength: [200, 'Feature description cannot exceed 200 characters']
  }],
  challenges: [{
    type: String,
    trim: true,
    maxlength: [300, 'Challenge description cannot exceed 300 characters']
  }],
  solutions: [{
    type: String,
    trim: true,
    maxlength: [300, 'Solution description cannot exceed 300 characters']
  }],
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['completed', 'in-progress', 'planned'],
    default: 'completed'
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  metrics: {
    users: {
      type: Number,
      default: 0
    },
    downloads: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
projectSchema.index({ category: 1, featured: 1, order: 1 });
projectSchema.index({ status: 1, createdAt: -1 });
projectSchema.index({ technologies: 1 });
projectSchema.index({ tags: 1 });
projectSchema.index({ title: 'text', description: 'text', shortDescription: 'text' });

// Virtual for project duration
projectSchema.virtual('duration').get(function() {
  if (this.startDate && this.endDate) {
    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
  return null;
});

// Virtual for formatted dates
projectSchema.virtual('formattedStartDate').get(function() {
  if (this.startDate) {
    return this.startDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  }
  return null;
});

projectSchema.virtual('formattedEndDate').get(function() {
  if (this.endDate) {
    return this.endDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  }
  return null;
});

// Pre-save middleware to sanitize data
projectSchema.pre('save', function(next) {
  // Trim whitespace from string fields
  if (this.title) this.title = this.title.trim();
  if (this.description) this.description = this.description.trim();
  if (this.shortDescription) this.shortDescription = this.shortDescription.trim();
  if (this.client) this.client = this.client.trim();
  
  // Ensure technologies array has unique values
  if (this.technologies) {
    this.technologies = [...new Set(this.technologies.map(tech => tech.trim()))];
  }
  
  // Ensure tags array has unique values
  if (this.tags) {
    this.tags = [...new Set(this.tags.map(tag => tag.trim().toLowerCase()))];
  }
  
  next();
});

// Static method to get featured projects
projectSchema.statics.getFeatured = function(limit = 6) {
  return this.find({ featured: true, status: 'completed' })
    .sort({ order: 1, createdAt: -1 })
    .limit(limit);
};

// Static method to get projects by category
projectSchema.statics.getByCategory = function(category, limit = 10) {
  return this.find({ category, status: 'completed' })
    .sort({ order: 1, createdAt: -1 })
    .limit(limit);
};

// Static method to get project statistics
projectSchema.statics.getStats = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        totalProjects: { $sum: 1 },
        totalCompleted: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        totalInProgress: {
          $sum: { $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0] }
        },
        totalPlanned: {
          $sum: { $cond: [{ $eq: ['$status', 'planned'] }, 1, 0] }
        },
        totalFeatured: {
          $sum: { $cond: ['$featured', 1, 0] }
        }
      }
    }
  ]);
  
  return stats[0] || {
    totalProjects: 0,
    totalCompleted: 0,
    totalInProgress: 0,
    totalPlanned: 0,
    totalFeatured: 0
  };
};

// Instance method to toggle featured status
projectSchema.methods.toggleFeatured = function() {
  this.featured = !this.featured;
  return this.save();
};

// Instance method to update status
projectSchema.methods.updateStatus = function(newStatus) {
  if (['completed', 'in-progress', 'planned'].includes(newStatus)) {
    this.status = newStatus;
    return this.save();
  }
  throw new Error('Invalid status');
};

module.exports = mongoose.model('Project', projectSchema);
