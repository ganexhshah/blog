import Blog from '../models/Blog.model.js'

// Create new blog
export const createBlog = async (req, res) => {
  try {
    const { title, slug, description, content, featuredImage, tags, published } = req.body

    const blog = new Blog({
      title,
      slug,
      description,
      content,
      featuredImage,
      tags,
      published,
    })

    await blog.save()
    res.status(201).json({ success: true, data: blog })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Get all blogs
export const getAllBlogs = async (req, res) => {
  try {
    const { published, page = 1, limit = 10 } = req.query

    const query = published ? { published: published === 'true' } : {}
    
    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const count = await Blog.countDocuments(query)

    res.json({
      success: true,
      data: blogs,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get blog by slug
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug })
    
    if (!blog) {
      return res.status(404).json({ success: false, error: 'Blog not found' })
    }

    // Increment views
    blog.views += 1
    await blog.save()

    res.json({ success: true, data: blog })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update blog
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!blog) {
      return res.status(404).json({ success: false, error: 'Blog not found' })
    }

    res.json({ success: true, data: blog })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Delete blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id)

    if (!blog) {
      return res.status(404).json({ success: false, error: 'Blog not found' })
    }

    res.json({ success: true, message: 'Blog deleted successfully' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
