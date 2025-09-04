
import React, { useState } from 'react';
import * as api from '../api';

const AddHabit = ({ onHabitAdded }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await api.createHabit({ title });
      setTitle('');
      onHabitAdded();
    } catch (error) {
      console.error('Error adding habit:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Add a new habit..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-grow px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md focus:outline-none focus:border-white"
      />
      <button type="submit" className="bg-zinc-800 text-white font-semibold py-2 px-4 rounded-md hover:bg-zinc-700 transition-colors">
        Add
      </button>
    </form>
  );
};

export default AddHabit;