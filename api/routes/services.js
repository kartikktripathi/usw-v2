const express = require('express');
const { supabase } = require('../lib/supabase');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all services
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*');
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error('Services route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single service by ID
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Service not found' });
    res.json(data);
  } catch (err) {
    console.error('Services route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add a service (Protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { id, title, description, benefits, ctaText, iconName } = req.body;
    const { data, error } = await supabase
      .from('services')
      .insert([{ id, title, description, benefits, ctaText, iconName }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error('Services route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a service (Protected)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, description, benefits, ctaText, iconName } = req.body;
    const { data, error } = await supabase
      .from('services')
      .update({ title, description, benefits, ctaText, iconName })
      .eq('id', req.params.id)
      .select();
    
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ error: 'Service not found' });
    res.json(data[0]);
  } catch (err) {
    console.error('Services route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a service (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', req.params.id);
    
    if (error) throw error;
    res.json({ message: 'Service deleted successfully' });
  } catch (err) {
    console.error('Services route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
