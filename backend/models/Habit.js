
const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    streak: {
        type: Number,
        default: 0,
    },
    progress: [
        {
            date: { type: Date },
            status: { type: String, enum: ['done', 'missed', 'pending'], default: 'pending' },
        },
    ],
    createdAt: {
        type: Date,
        default: Date.now,
    },
    reminderEnabled: { type: Boolean, default: false },
    reminderTime: { type: String }, // e.g., "08:00"
});

module.exports = mongoose.model('Habit', HabitSchema);