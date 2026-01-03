const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:5000/api'

export interface Blog {
  _id: string
  title: string
  slug: string
  description: string
  content: string
  author: string
  featuredImage?: {
    url: string
    publicId: string
  }
  tags: string[]
  published: boolean
  views: number
  readingTime: number
  createdAt: string
  updatedAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  error?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  totalPages: number
  currentPage: number
}

// Fetch all blogs
export async function getAllBlogs(page = 1, limit = 10, published = true) {
  const response = await fetch(
    `${API_URL}/blogs?page=${page}&limit=${limit}&published=${published}`
  )
  return response.json() as Promise<PaginatedResponse<Blog>>
}

// Fetch blog by slug
export async function getBlogBySlug(slug: string) {
  const response = await fetch(`${API_URL}/blogs/${slug}`)
  return response.json() as Promise<ApiResponse<Blog>>
}

// Create new blog
export async function createBlog(blogData: Partial<Blog>) {
  const response = await fetch(`${API_URL}/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blogData),
  })
  return response.json() as Promise<ApiResponse<Blog>>
}

// Update blog
export async function updateBlog(id: string, blogData: Partial<Blog>) {
  const response = await fetch(`${API_URL}/blogs/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blogData),
  })
  return response.json() as Promise<ApiResponse<Blog>>
}

// Delete blog
export async function deleteBlog(id: string) {
  const response = await fetch(`${API_URL}/blogs/${id}`, {
    method: 'DELETE',
  })
  return response.json() as Promise<ApiResponse<{ message: string }>>
}

// Upload image
export async function uploadImage(file: File) {
  const formData = new FormData()
  formData.append('image', file)

  const response = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    body: formData,
  })
  return response.json() as Promise<
    ApiResponse<{ url: string; publicId: string }>
  >
}

// Delete image
export async function deleteImage(publicId: string) {
  const response = await fetch(`${API_URL}/upload/${publicId}`, {
    method: 'DELETE',
  })
  return response.json() as Promise<ApiResponse<{ message: string }>>
}
