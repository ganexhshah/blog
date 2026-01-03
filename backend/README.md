# Blog Backend API

Node.js backend with MongoDB Atlas and Cloudinary for blog management.

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Configure environment variables:
   - **MongoDB Atlas**: Get connection string from https://cloud.mongodb.com
   - **Cloudinary**: Get credentials from https://cloudinary.com/console

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### Blogs
- `POST /api/blogs` - Create new blog
- `GET /api/blogs` - Get all blogs (with pagination)
- `GET /api/blogs/:slug` - Get blog by slug
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog

### Upload
- `POST /api/upload` - Upload image to Cloudinary
- `DELETE /api/upload/:publicId` - Delete image from Cloudinary

## Example Usage

### Create Blog
```bash
curl -X POST http://localhost:5000/api/blogs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog",
    "slug": "my-first-blog",
    "description": "This is my first blog post",
    "content": "Full blog content here...",
    "tags": ["tech", "nodejs"],
    "published": true
  }'
```

### Upload Image
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "image=@/path/to/image.jpg"
```
