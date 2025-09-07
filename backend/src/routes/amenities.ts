import express from 'express';
import { getAmenities, getAmenity } from '../controllers/amenityController';

const router = express.Router();

// Public routes
router.get('/', getAmenities);
router.get('/:id', getAmenity);

export default router;
