import express from 'express'
import multer from 'multer'
import { uploadImage, deleteImage } from '../controllers/upload.controller.js'

const router = express.Router()

const storage = multer.memoryStorage()
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'))
    }
  },
})

router.post('/', upload.single('image'), uploadImage)
router.delete('/:publicId', deleteImage)

export default router
