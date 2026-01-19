import express from 'express';
import { signup, verifyEmail, getMe } from '../controllers/authController.js';
import { protectRoute } from '../middleware/auth.middleware.js';


const router = express.Router();

router.post('/signup', signup);
router.post('/verify-email',verifyEmail);
router.get('/me', protectRoute, getMe);
export default router;