import express from 'express';
import { testNotes } from '../controller/noteController.js';

const router = express.Router();

router.get("/", testNotes);

export default router;