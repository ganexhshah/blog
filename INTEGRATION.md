# Frontend-Backend Integration Guide

## Setup Complete! ✅

Your Astro frontend is now connected to the Node.js backend.

## What's Been Created:

### 1. API Client (`src/lib/api.ts`)
- TypeScript functions to interact with backend
- Type-safe API calls
- Functions for CRUD operations and image uploads

### 2. API Routes (`src/pages/api/blogs.ts`)
- Server-side proxy to backend
- Handles GET and POST requests

### 3. Pages Created:
- `/blogs` - List all blog posts
- `/blogs/[slug]` - Individual blog post page
- `/admin/create` - Create new blog post (with image upload)

## How to Use:

### 1. Start Backend (Terminal 1):
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

### 2. Start Frontend (Terminal 2):
```bash
npm run dev
```
Frontend runs on: http://localhost:1234

### 3. Create Your First Blog:
1. Go to: http://localhost:1234/admin/create
2. Fill in the form
3. Upload an image (optional)
4. Click "Create Blog Post"

### 4. View Blogs:
- All blogs: http://localhost:1234/blogs
- Single blog: http://localhost:1234/blogs/your-slug

## API Usage in Your Code:

```typescript
import { getAllBlogs, getBlogBySlug, createBlog, uploadImage } from '@/lib/api'

// Get all blogs
const blogs = await getAllBlogs(1, 10, true)

// Get single blog
const blog = await getBlogBySlug('my-blog-slug')

// Create blog
const newBlog = await createBlog({
  title: 'My Blog',
  slug: 'my-blog',
  description: 'Description',
  content: 'Content here...',
  tags: ['tech', 'nodejs'],
  published: true
})

// Upload image
const image = await uploadImage(file)
```

## Environment Variables:

`.env` file created with:
```
PUBLIC_API_URL=http://localhost:5000/api
```

For production, update this to your deployed backend URL.

## Next Steps:

1. ✅ Backend running on port 5000
2. ✅ Frontend connected to backend
3. ✅ MongoDB Atlas storing data
4. ✅ Cloudinary handling images
5. 🎯 Create your first blog post at `/admin/create`
6. 🎯 Add authentication for admin routes (optional)
7. 🎯 Deploy both frontend and backend

## Deployment:

**Backend:**
- Deploy to: Render, Railway, Heroku, or Vercel
- Update MongoDB IP whitelist
- Set environment variables

**Frontend:**
- Deploy to: Vercel, Netlify
- Update `PUBLIC_API_URL` to production backend URL

Enjoy your full-stack blog! 🚀
