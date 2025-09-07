import { Request, Response } from 'express';
import pool from '../config/database';

export const getAmenities = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM amenities WHERE is_active = true ORDER BY name'
    );

    res.json({ amenities: result.rows });

  } catch (error) {
    console.error('Get amenities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAmenity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(
      'SELECT * FROM amenities WHERE id = $1 AND is_active = true',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Amenity not found' });
    }

    res.json({ amenity: result.rows[0] });

  } catch (error) {
    console.error('Get amenity error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};