import express from 'express';
import { testAuth } from '../controller/authController.js';

const router = express.Router();

router.get("/", testAuth);

export default router;