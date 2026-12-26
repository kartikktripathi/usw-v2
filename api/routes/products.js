const express = require('express');
const { supabase } = require('../lib/supabase');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error('Products route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single product by ID
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Product not found' });
    res.json(data);
  } catch (err) {
    console.error('Products route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add a product (Protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { id, title, category, description, features, imageLabel, iconName, product_img } = req.body;
    const { data, error } = await supabase
      .from('products')
      .insert([{ id, title, category, description, features, imageLabel, iconName, product_img }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error('Products route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a product (Protected)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, category, description, features, imageLabel, iconName, product_img } = req.body;
    const { data, error } = await supabase
      .from('products')
      .update({ title, category, description, features, imageLabel, iconName, product_img })
      .eq('id', req.params.id)
      .select();
    
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(data[0]);
  } catch (err) {
    console.error('Products route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a product (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', req.params.id);
    
    if (error) throw error;
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Products route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
