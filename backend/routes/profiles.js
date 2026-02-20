import express from 'express';
import Profile from '../models/Profile.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// Create profile (any authenticated user)
router.post('/', auth, authorize('manager'), async (req, res) => {
  try {
    const { name, email, skills, experience, availability } = req.body;

    const profile = new Profile({
      name,
      email,
      skills,
      experience,
      availability: availability !== undefined ? availability : true
    });

    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all profiles (manager only)
router.get('/', auth, authorize('manager'), async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get available profiles (manager only)
router.get('/available', auth, authorize('manager'), async (req, res) => {
  try {
    const profiles = await Profile.find({ availability: true }).sort({ createdAt: -1 });
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update profile (manager only)
router.put('/:id', auth, authorize('manager'), async (req, res) => {
  try {
    const { name, email, skills, experience, availability } = req.body;

    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      { name, email, skills, experience, availability },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete profile (manager only)
router.delete('/:id', auth, authorize('manager'), async (req, res) => {
  try {
    const profile = await Profile.findByIdAndDelete(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json({ message: 'Profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;