import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';

const ProgressChart = ({ progress }) => {
  const completed = progress;
  const inProgress = 100 - progress;

  const data = [
    { name: 'Completed', value: completed },
    { name: 'In Progress', value: inProgress },
  ];

  const COLORS = ['#2E7D32', '#A5D6A7']; // Dark + light green

  return (
    <div className="chart-container">
      <PieChart width={200} height={100}>
        <Pie
          data={data}
          startAngle={180}
          endAngle={0}
          innerRadius={60}
          outerRadius={80}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>

      {/* Striped Pending Area */}
      <div className="pending-stripes" />

      {/* Center Text */}
      <div className="chart-text">
        <h2>{progress}%</h2>
        <p>Project Ended</p>
      </div>

      {/* Legend */}
      <div className="legend">
        <div><span className="dot completed" /> Completed</div>
        <div><span className="dot inprogress" /> In Progress</div>
        <div><span className="dot pending" /> Pending</div>
      </div>
    </div>
  );
};

export default ProgressChart;
