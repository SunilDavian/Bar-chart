import { useState, useMemo } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

const STATS = [
  {
    department: 'Service',
    count: 50,
  },
  {
    department: 'Accounting',
    count: 150,
  },
  {
    department: 'Parts',
    count: 90,
  },
  {
    department: 'Retail',
    count: 300,
  },
  {
    department: 'Sales',
    count: 200,
  },
  {
    department: 'AEC',
    count: 180,
  },
  {
    department: 'TAP',
    count: 230,
  },
];

function App() {
  const totalCount = useMemo(() => {
    const counts = STATS.map((stat) => stat.count);
    return Math.max(...counts);
  }, []);

  return (
    <>
      <div>BAR CHART</div>
      <div className="barContainer">
        <div className="barStatsContainer">
          {STATS.map((stat) => (
            <div
              className="bar"
              style={{
                height: `${(stat.count / totalCount) * 100}%`,
              }}
            >
              <div className="tooltip">
                {stat.department} - {stat.count}
              </div>
            </div>
          ))}
        </div>
        <div className="x-axis">Count</div>
        <div className="y-axis">Department</div>
      </div>
    </>
  );
}

export default App;
