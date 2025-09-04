
const cron = require('node-cron');
const Habit = require('../models/Habit');
const User = require('../models/User');
const { sendReminderEmail } = require('./emailService');

// Run every hour at the beginning of the hour
cron.schedule('0 * * * *', async () => {
    const now = new Date();
    const currentHour = now.getHours().toString().padStart(2, '0');
    const currentTime = `${currentHour}:00`;

    try {
        const habitsToRemind = await Habit.find({
            reminderEnabled: true,
            reminderTime: currentTime,
        }).populate('user');
        
        for (const habit of habitsToRemind) {
            const today = new Date().setHours(0,0,0,0);
            const hasCompletedToday = habit.progress.some(p => 
                new Date(p.date).setHours(0,0,0,0) === today && p.status === 'done'
            );

            if (!hasCompletedToday) {
                await sendReminderEmail(habit.user.email, habit.user.username, habit.title);
            }
        }
    } catch (error) {
        console.error('Error in cron job:', error);
    }
});