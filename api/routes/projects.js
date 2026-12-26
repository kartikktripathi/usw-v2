const express = require('express');
const { supabase } = require('../lib/supabase');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all projects
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*');
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error('Projects route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single project by ID
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Project not found' });
    res.json(data);
  } catch (err) {
    console.error('Projects route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add a project (Protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      id, name, industry, category, imageLabel, clientProfile, challenge,
      solution, outcome, background, approach, approachSummary, investigation,
      permanentSolution, resultsList, outcomeDetail, keyLearning, project_img
    } = req.body;
    
    const { data, error } = await supabase
      .from('projects')
      .insert([{
        id, name, industry, category, imageLabel, clientProfile, challenge,
        solution, outcome, background, approach, approachSummary, investigation,
        permanentSolution, resultsList, outcomeDetail, keyLearning, project_img
      }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error('Projects route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a project (Protected)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const {
      name, industry, category, imageLabel, clientProfile, challenge,
      solution, outcome, background, approach, approachSummary, investigation,
      permanentSolution, resultsList, outcomeDetail, keyLearning, project_img
    } = req.body;
    
    const { data, error } = await supabase
      .from('projects')
      .update({
        name, industry, category, imageLabel, clientProfile, challenge,
        solution, outcome, background, approach, approachSummary, investigation,
        permanentSolution, resultsList, outcomeDetail, keyLearning, project_img
      })
      .eq('id', req.params.id)
      .select();
    
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ error: 'Project not found' });
    res.json(data[0]);
  } catch (err) {
    console.error('Projects route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a project (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', req.params.id);
    
    if (error) throw error;
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    console.error('Projects route error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
