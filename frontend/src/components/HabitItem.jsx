import React, { useState } from 'react';
import Confetti from 'react-confetti';
import * as api from '../api';
import HabitCalendar from './HabitCalendar';

// A simple SVG icon for the delete button
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.033-2.134H8.033C6.913 3.75 6 4.704 6 5.834v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
);

const HabitItem = ({ habit, onUpdate }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      await api.deleteHabit(habit._id);
      onUpdate();
    }
  };

  const handleTrack = async (status) => {
    // Only show confetti when marking a habit as 'done'
    if (status === 'done') {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }
    // The onUpdate function will refetch all necessary data
    await api.trackHabit(habit._id, { status });
    onUpdate();
  };

  // Helper function to check if the habit was already marked 'done' today
  const isDoneToday = () => {
    const today = new Date().setHours(0,0,0,0);
    return habit.progress.some(p => new Date(p.date).setHours(0,0,0,0) === today && p.status === 'done');
  };

  return (
    <>
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={200} />}
      
      <div className="border border-zinc-800 bg-zinc-900/50 rounded-md p-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          {/* Left side: Checkbox, Title, and Streak */}
          <div className="flex items-center gap-3 mb-2 sm:mb-0">
            <button
              onClick={() => handleTrack('done')}
              disabled={isDoneToday()}
              className={`w-6 h-6 border-2 rounded-full flex items-center justify-center transition-all 
                ${isDoneToday() 
                  ? 'bg-green-500 border-green-500 cursor-default' 
                  : 'border-zinc-700 hover:border-green-500'
                }`}
              title="Mark as done"
            >
              {isDoneToday() && <span className="text-white font-bold text-sm">✓</span>}
            </button>
            <div>
              <p className="font-medium">{habit.title}</p>
              <p className="text-sm text-zinc-400">
                Streak: <span className="font-bold text-yellow-400">{habit.streak || 0}</span>
              </p>
            </div>
          </div>

          {/* Right side: Action Buttons */}
          <div className="flex items-center self-end sm:self-center gap-2">
            <button onClick={() => setShowCalendar(!showCalendar)} className="text-xs text-zinc-400 hover:underline px-2">
              {showCalendar ? 'Hide' : 'Show'} Progress
            </button>
            <button onClick={handleDelete} className="text-zinc-500 hover:text-red-500 transition-colors" title="Delete habit">
              <TrashIcon />
            </button>
          </div>
        </div>
        {/* Collapsible Calendar View */}
        {showCalendar && <HabitCalendar progress={habit.progress} />}
      </div>
    </>
  );
};

export default HabitItem;