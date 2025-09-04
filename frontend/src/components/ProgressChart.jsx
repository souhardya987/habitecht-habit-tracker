
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const processDataForChart = (habits) => {
    const dataByDate = {};
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toLocaleDateString('en-US', { weekday: 'short' });
        dataByDate[d.setHours(0,0,0,0)] = { name: dateStr, completed: 0, total: 0 };
    }

    habits.forEach(habit => {
        habit.progress.forEach(p => {
            const pDate = new Date(p.date).setHours(0,0,0,0);
            if (dataByDate[pDate]) {
                dataByDate[pDate].total += 1;
                if (p.status === 'done') {
                    dataByDate[pDate].completed += 1;
                }
            }
        });
    });
    
    return Object.values(dataByDate).map(d => ({
        ...d,
        completionRate: d.total > 0 ? (d.completed / d.total) * 100 : 0,
    }));
};

const ProgressChart = ({ habits }) => {
    const chartData = processDataForChart(habits);

    return (
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-md mt-6">
            <h2 className="font-bold text-white mb-4">Weekly Progress</h2>
            <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} />
                    <YAxis stroke="#a1a1aa" fontSize={12} unit="%" />
                    <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
                    <Bar dataKey="completionRate" fill="#22c55e" name="Completion %" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ProgressChart;