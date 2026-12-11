import express from 'express'
import { changePassword, getPublishedImages, getUser, loginUser, registerUser } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/data', protect, getUser)
userRouter.post('/change-password', protect, changePassword)
userRouter.get('/published-images', getPublishedImages)

export default userRouter;