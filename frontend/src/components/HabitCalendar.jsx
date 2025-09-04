
import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Default styling
import './CalendarOverride.css'; // Our custom styles

const HabitCalendar = ({ progress }) => {
    const tileClassName = ({ date, view }) => {
        if (view === 'month') {
            const dateStr = date.toDateString();
            const progressEntry = progress.find(p => new Date(p.date).toDateString() === dateStr);
            if (progressEntry) {
                return `tile-${progressEntry.status}`; // e.g., tile-done
            }
        }
        return '';
    };

    return (
        <div className="my-4">
            <Calendar
                tileClassName={tileClassName}
                showNeighboringMonth={false}
            />
        </div>
    );
};

export default HabitCalendar;