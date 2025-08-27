const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address'
    ]
  },
  company: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  phone: {
    type: String,
    trim: true,
    maxlength: [20, 'Phone number cannot exceed 20 characters']
  },
  service: {
    type: String,
    required: [true, 'Service selection is required'],
    enum: [
      'Web Development',
      'Mobile App Development',
      'UI/UX Design',
      'Software Consulting',
      'Custom Software',
      'Other'
    ]
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['new', 'in-progress', 'contacted', 'closed'],
    default: 'new'
  },
  source: {
    type: String,
    default: 'website'
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ service: 1, createdAt: -1 });

// Virtual for formatted date
contactSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Pre-save middleware to sanitize data
contactSchema.pre('save', function(next) {
  // Trim whitespace from string fields
  if (this.name) this.name = this.name.trim();
  if (this.company) this.company = this.company.trim();
  if (this.phone) this.phone = this.phone.trim();
  if (this.message) this.message = this.message.trim();
  
  next();
});

// Static method to get contact statistics
contactSchema.statics.getStats = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        totalContacts: { $sum: 1 },
        totalNew: {
          $sum: { $cond: [{ $eq: ['$status', 'new'] }, 1, 0] }
        },
        totalInProgress: {
          $sum: { $cond: [{ $eq: ['$status', 'in-progress'] }, 1, 0] }
        },
        totalContacted: {
          $sum: { $cond: [{ $eq: ['$status', 'contacted'] }, 1, 0] }
        },
        totalClosed: {
          $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] }
        }
      }
    }
  ]);
  
  return stats[0] || {
    totalContacts: 0,
    totalNew: 0,
    totalInProgress: 0,
    totalContacted: 0,
    totalClosed: 0
  };
};

// Instance method to mark as contacted
contactSchema.methods.markAsContacted = function() {
  this.status = 'contacted';
  return this.save();
};

// Instance method to close contact
contactSchema.methods.closeContact = function() {
  this.status = 'closed';
  return this.save();
};

module.exports = mongoose.model('Contact', contactSchema);
