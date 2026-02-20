import express from 'express';
import Task from '../models/Task.js';
import Profile from '../models/Profile.js';
import { auth, authorize } from '../middleware/auth.js';
import axios from 'axios';

const router = express.Router();

// Create task (client only)
router.post('/', auth, authorize('client'), async (req, res) => {
  try {
    const { title, description, date, skillRequirements } = req.body;

    const task = new Task({
      title,
      description,
      date,
      skillRequirements,
      clientId: req.user.userId
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all tasks for client
router.get('/my-tasks', auth, authorize('client'), async (req, res) => {
  try {
    const tasks = await Task.find({ clientId: req.user.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all pending tasks for manager
router.get('/pending', auth, authorize('manager'), async (req, res) => {
  try {
    const tasks = await Task.find({ status: 'pending' }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all tasks for manager
router.get('/all', auth, authorize('manager'), async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Match profiles using DeepSeek AI
router.post('/:id/match-profiles', auth, authorize('manager'), async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Get all available profiles
    const profiles = await Profile.find({ availability: true });

    if (profiles.length === 0) {
      return res.status(404).json({ message: 'No available profiles found' });
    }

    // Create prompt for DeepSeek
    const prompt = `
You are an AI assistant that matches development profiles to project requirements.

Task Details:
- Title: ${task.title}
- Description: ${task.description}
- Skill Requirements: ${task.skillRequirements}
- Date: ${task.date}

Available Profiles:
${profiles.map(p => `
- ID: ${p._id.toString()}
- Name: ${p.name}
- Email: ${p.email}
- Skills: ${p.skills}
- Experience: ${p.experience}
`).join('\n')}

Please analyze the task requirements and match them with the available profiles. 
For each profile, provide:
1. A match score (0-100)
2. A brief reason for the match

Return the results in this exact JSON format (no markdown, just the JSON):
{
  "matches": [
    {
      "profileId": "exact_mongodb_object_id_string",
      "name": "profile_name",
      "reason": "reason_for_match",
      "score": 85
    }
  ]
}

IMPORTANT: The profileId MUST be the exact MongoDB ObjectId string from the "ID" field above.
Only include profiles that have a match score of 50 or higher, sorted by score in descending order.
Limit to top 5 matches maximum.
    `;

    // Call DeepSeek API
    const deepseekResponse = await axios.post(
      'https://api.deepseek.com/v1/chat/completions',
      {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that matches profiles to tasks and returns JSON responses.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Parse the response
    const content = deepseekResponse.data.choices[0].message.content;
    const cleanedContent = content.replace(/```json\n?|\n?```/g, '').trim();
    const matchesData = JSON.parse(cleanedContent);

    // Update task with matched profiles
    task.matchedProfiles = matchesData.matches.map(match => ({
      profileId: match.profileId,
      reason: match.reason,
      score: match.score
    }));

    await task.save();

    // Populate profile details for response
    const taskWithProfiles = await Task.findById(task._id).populate('matchedProfiles.profileId');

    res.json(taskWithProfiles);
  } catch (error) {
    console.error('DeepSeek API Error:', error.response?.data || error.message);
    res.status(500).json({ 
      message: 'Error matching profiles', 
      error: error.response?.data || error.message 
    });
  }
});

// Assign profile to task
router.post('/:id/assign', auth, authorize('manager'), async (req, res) => {
  try {
    const { profileId } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const profile = await Profile.findById(profileId);
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    // Update task
    task.assignedProfile = profileId;
    task.assignedTo = profile.name;
    task.status = 'assigned';
    task.matchedProfiles = []; // Clear matched profiles after assignment

    await task.save();

    // Get updated task with profile details
    const updatedTask = await Task.findById(task._id).populate('assignedProfile');

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get task by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedProfile').populate('matchedProfiles.profileId');
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check authorization
    if (req.user.role === 'client' && task.clientId.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;