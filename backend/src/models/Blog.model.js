import mongoose from 'mongoose'

// Function to calculate reading time
const calculateReadingTime = (content) => {
  const wordsPerMinute = 200 // Average reading speed
  const words = content.trim().split(/\s+/).length
  const readingTime = Math.ceil(words / wordsPerMinute)
  return readingTime
}

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      default: 'Ganesh Shah',
    },
    featuredImage: {
      url: String,
      publicId: String,
    },
    tags: [String],
    published: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    readingTime: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
)

// Pre-save middleware to calculate reading time
blogSchema.pre('save', function (next) {
  if (this.isModified('content')) {
    this.readingTime = calculateReadingTime(this.content)
  }
  next()
})

export default mongoose.model('Blog', blogSchema)
