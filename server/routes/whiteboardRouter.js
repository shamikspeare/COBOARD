import express from 'express';
import {createWhiteboard, getUserWhiteboards, deleteWhiteboard  } from '../controllers/whiteboardController.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/create', protectRoute,createWhiteboard);
router.get('/user-whiteboards', protectRoute, getUserWhiteboards);
router.delete('/delete/:roomId', protectRoute, deleteWhiteboard);

export default router;