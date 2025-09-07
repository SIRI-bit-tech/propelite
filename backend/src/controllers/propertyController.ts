import { Request, Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { CreatePropertyData } from '../models/Property';

export const getProperties = async (req: Request, res: Response) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      city, 
      property_type, 
      min_price, 
      max_price,
      bedrooms,
      bathrooms 
    } = req.query;

    let query = `
      SELECT p.*, 
             u.first_name as agent_first_name, 
             u.last_name as agent_last_name,
             u.email as agent_email
      FROM properties p
      LEFT JOIN users u ON p.agent_id = u.id
      WHERE p.status = 'Active'
    `;
    
    const params: any[] = [];
    let paramCount = 1;

    if (city) {
      query += ` AND p.city ILIKE $${paramCount}`;
      params.push(`%${city}%`);
      paramCount++;
    }

    if (property_type) {
      query += ` AND p.property_type = $${paramCount}`;
      params.push(property_type);
      paramCount++;
    }

    if (min_price) {
      query += ` AND p.price >= $${paramCount}`;
      params.push(min_price);
      paramCount++;
    }

    if (max_price) {
      query += ` AND p.price <= $${paramCount}`;
      params.push(max_price);
      paramCount++;
    }

    if (bedrooms) {
      query += ` AND p.bedrooms >= $${paramCount}`;
      params.push(bedrooms);
      paramCount++;
    }

    if (bathrooms) {
      query += ` AND p.bathrooms >= $${paramCount}`;
      params.push(bathrooms);
      paramCount++;
    }

    // Add pagination
    const offset = (Number(page) - 1) * Number(limit);
    query += ` ORDER BY p.created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);

    // Get total count for pagination
    const countQuery = query.replace('SELECT p.*, u.first_name as agent_first_name, u.last_name as agent_last_name, u.email as agent_email FROM properties p LEFT JOIN users u ON p.agent_id = u.id', 'SELECT COUNT(*) FROM properties p').split('ORDER BY')[0];
    const countResult = await pool.query(countQuery, params.slice(0, -2));
    
    // Fixed: Access count correctly
    const totalCount = parseInt(countResult.rows[0]?.count || countResult.rows[0]?.['?column?'] || '0');

    res.json({
      properties: result.rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: totalCount,
        pages: Math.ceil(totalCount / Number(limit))
      }
    });

  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProperty = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      SELECT p.*, 
             u.first_name as agent_first_name, 
             u.last_name as agent_last_name,
             u.email as agent_email
      FROM properties p
      LEFT JOIN users u ON p.agent_id = u.id
      WHERE p.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // Get property images
    const imagesResult = await pool.query(
      'SELECT * FROM property_images WHERE property_id = $1 ORDER BY display_order',
      [id]
    );

    // Get property amenities
    const amenitiesResult = await pool.query(`
      SELECT a.* FROM amenities a
      JOIN property_amenities pa ON a.id = pa.amenity_id
      WHERE pa.property_id = $1
    `, [id]);

    const property = result.rows[0];
    property.images = imagesResult.rows;
    property.amenities = amenitiesResult.rows;

    res.json({ property });

  } catch (error) {
    console.error('Get property error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createProperty = async (req: AuthRequest, res: Response) => {
  try {
    const data: CreatePropertyData = req.body;
    
    const result = await pool.query(`
      INSERT INTO properties (
        title, description, price, property_type, listing_type, status,
        address, city, state, zip_code, country, latitude, longitude,
        bedrooms, bathrooms, square_footage, lot_size, year_built,
        owner_id, agent_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
      RETURNING *
    `, [
      data.title, data.description, data.price, data.property_type, data.listing_type, 'Active',
      data.address, data.city, data.state, data.zip_code, data.country || 'USA', 
      data.latitude, data.longitude, data.bedrooms, data.bathrooms, 
      data.square_footage, data.lot_size, data.year_built,
      req.user.id, req.user.id // Owner and agent are the same for now
    ]);

    const property = result.rows[0];

    // Add amenities if provided
    if (data.amenity_ids && data.amenity_ids.length > 0) {
      const amenityValues = data.amenity_ids.map(amenityId => 
        `(${property.id}, ${amenityId})`
      ).join(', ');
      
      await pool.query(`
        INSERT INTO property_amenities (property_id, amenity_id) 
        VALUES ${amenityValues}
      `);
    }

    res.status(201).json({ 
      message: 'Property created successfully',
      property 
    });

  } catch (error) {
    console.error('Create property error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProperty = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreatePropertyData> = req.body;

    // Check if property exists and user owns it
    const existingProperty = await pool.query(
      'SELECT * FROM properties WHERE id = $1 AND owner_id = $2',
      [id, req.user.id]
    );

    if (existingProperty.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    // Build update query dynamically
    const updates: string[] = [];
    const params: any[] = [];
    let paramCount = 1;

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && key !== 'amenity_ids') {
        updates.push(`${key} = $${paramCount}`);
        params.push(value);
        paramCount++;
      }
    });

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    params.push(id);
    const query = `UPDATE properties SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, params);
    const property = result.rows[0];

    // Update amenities if provided
    if (data.amenity_ids) {
      // Remove existing amenities
      await pool.query('DELETE FROM property_amenities WHERE property_id = $1', [id]);
      
      // Add new amenities
      if (data.amenity_ids.length > 0) {
        const amenityValues = data.amenity_ids.map(amenityId => 
          `(${id}, ${amenityId})`
        ).join(', ');
        
        await pool.query(`
          INSERT INTO property_amenities (property_id, amenity_id) 
          VALUES ${amenityValues}
        `);
      }
    }

    res.json({ 
      message: 'Property updated successfully',
      property 
    });

  } catch (error) {
    console.error('Update property error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteProperty = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if property exists and user owns it
    const result = await pool.query(
      'DELETE FROM properties WHERE id = $1 AND owner_id = $2 RETURNING *',
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found or access denied' });
    }

    res.json({ message: 'Property deleted successfully' });

  } catch (error) {
    console.error('Delete property error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};