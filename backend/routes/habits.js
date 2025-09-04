const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Habit = require('../models/Habit');
const User = require('../models/User');

// @route   GET api/habits
// @desc    Get all habits for a logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/habits
// @desc    Create a new habit
router.post('/', auth, async (req, res) => {
  const { title } = req.body;
  try {
    const newHabit = new Habit({ title, user: req.user.id });
    const habit = await newHabit.save();
    res.json(habit);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/habits/:id
// @desc    Delete a habit
router.delete('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit || habit.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized or habit not found' });
    }
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Habit removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


// @route   PUT api/habits/track/:id
// @desc    Track a habit's progress (done/missed) and handle all game logic
router.put('/track/:id', auth, async (req, res) => {
  const { status } = req.body;
  if (!['done', 'missed'].includes(status)) {
    return res.status(400).json({ msg: 'Invalid status.' });
  }

  try {
    const habit = await Habit.findById(req.params.id);
    const user = await User.findById(req.user.id);

    if (!habit || !user || habit.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized or resource not found' });
    }

    const today = new Date().setHours(0, 0, 0, 0);
    const progressIndex = habit.progress.findIndex(p => new Date(p.date).setHours(0, 0, 0, 0) === today);

    // Update or add today's progress entry
    if (progressIndex > -1) {
      habit.progress[progressIndex].status = status;
    } else {
      habit.progress.push({ date: new Date(), status });
    }

    // --- Robust Streak Logic ---
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);

    // Find the most recent entry before today that was marked 'done'
    const lastDoneEntry = habit.progress
        .filter(p => p.status === 'done' && new Date(p.date).setHours(0, 0, 0, 0) < today)
        .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    if (status === 'done') {
      // If the last completion was yesterday, increment the streak
      if (lastDoneEntry && new Date(lastDoneEntry.date).setHours(0, 0, 0, 0) === yesterday.getTime()) {
        habit.streak = (habit.streak || 0) + 1;
      } else {
        // Otherwise, this is a new streak
        habit.streak = 1;
      }

      // --- Gamification: Award XP and check for level-ups ---
      user.xp += 10;
      if (user.xp >= user.level * 100) {
        user.level += 1;
        if (!user.achievements.includes(`Leveled Up to ${user.level}!`)) {
            user.achievements.push(`Leveled Up to ${user.level}!`);
        }
      }

      // --- Gamification: Check for Achievements ---
      if (habit.streak >= 7 && !user.achievements.includes('7-Day Streak')) {
        user.achievements.push('7-Day Streak');
      }
      if (user.xp >= 10 && !user.achievements.includes('First Steps')) {
        user.achievements.push('First Steps');
      }

    } else { // status === 'missed'
      habit.streak = 0; // Reset streak if the habit is missed
    }
    
    await user.save();
    const updatedHabit = await habit.save();
    
    // Return both updated objects so the frontend can update everything at once
    res.json({ habit: updatedHabit, user });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;