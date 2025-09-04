import React, { useState, useEffect } from 'react';
import * as api from '../api';
import HabitItem from '../components/HabitItem';
import AddHabit from '../components/AddHabit';
import ProgressChart from '../components/ProgressChart';

// A simple component to display achievements
const Achievements = ({ list }) => {
  if (!list || list.length === 0) return null;
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-md mt-6">
        <h2 className="font-bold text-yellow-400 mb-2">🏆 Achievements</h2>
        <div className="flex flex-wrap gap-2">
            {list.map(ach => (
                <span key={ach} className="bg-zinc-800 text-xs font-semibold px-2 py-1 rounded-full">{ach}</span>
            ))}
        </div>
    </div>
  );
};

const Dashboard = ({ user, setUser }) => {
  const [habits, setHabits] = useState([]);
  
  // 1. Set your fixed quote here
  const [quote, setQuote] = useState({ 
    content: "The secret of getting ahead is getting started.", 
    author: "Mark Twain"
  });

  const fetchHabits = async () => {
    try {
      const { data } = await api.fetchHabits();
      setHabits(data);
    } catch (error) { console.error('Error fetching habits:', error); }
  };
  
  // 2. The API call for the quote has been removed from useEffect
  useEffect(() => {
    fetchHabits();
  }, []);

  const handleUpdate = async () => {
    await fetchHabits();
    try {
        const { data } = await api.fetchCurrentUser();
        setUser(data);
    } catch (error) { 
        console.error('Error refetching user:', error);
    }
  };

  return (
    <div className="mt-8">
      {/* This component will now display your fixed quote */}
      <div className="text-center mb-8 border border-dashed border-zinc-700 p-4 rounded-md">
        <p className="italic">"{quote.content}"</p>
        <p className="text-xs text-zinc-400 mt-1">- {quote.author}</p>
      </div>

      <AddHabit onHabitAdded={fetchHabits} />
      
      {user && <Achievements list={user.achievements} />}
      
      {habits.length > 0 && <ProgressChart habits={habits} />}

      <div className="mt-6 flex flex-col gap-2">
        {habits.length > 0 ? (
          habits.map((habit) => <HabitItem key={habit._id} habit={habit} onUpdate={handleUpdate} />)
        ) : (
          <div className="text-center py-10">
            <p className="text-zinc-400">Your habit list is empty. Add one to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;