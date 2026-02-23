import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import useLocalStorage from "../hooks/useLocalStorage";

function Dashboard() {
  const { user } = useAuth();
  const [todos] = useLocalStorage("todos", []);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0
  });

  useEffect(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    const highPriority = todos.filter(t => t.priority === 'high').length;

    setStats({ total, completed, pending, highPriority });
  }, [todos]);

  const completionPercentage = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  const priorityData = [
    { label: 'High', count: todos.filter(t => t.priority === 'high').length, color: '#f5576c' },
    { label: 'Medium', count: todos.filter(t => t.priority === 'medium').length, color: '#4facfe' },
    { label: 'Low', count: todos.filter(t => t.priority === 'low').length, color: '#43e97b' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Dashboard</h1>
        <p style={styles.subtitle}>Hello, {user?.username}! Here's your productivity overview</p>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <StatCard 
          icon="📝" 
          title="Total Tasks" 
          value={stats.total} 
          color="#667eea"
        />
        <StatCard 
          icon="✅" 
          title="Completed" 
          value={stats.completed} 
          color="#43e97b"
        />
        <StatCard 
          icon="⏳" 
          title="Pending" 
          value={stats.pending} 
          color="#f5576c"
        />
        <StatCard 
          icon="🔥" 
          title="High Priority" 
          value={stats.highPriority} 
          color="#fa8231"
        />
      </div>

      {/* Charts Section */}
      <div style={styles.chartsGrid}>
        
        {/* Progress Chart */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>📈 Completion Progress</h3>
          <div style={styles.progressContainer}>
            <div style={styles.progressCircle}>
              <svg width="200" height="200" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#e0e7ff"
                  strokeWidth="20"
                />
                {/* Progress circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="20"
                  strokeDasharray={`${2 * Math.PI * 80}`}
                  strokeDashoffset={`${2 * Math.PI * 80 * (1 - completionPercentage / 100)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 100 100)"
                />
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                </defs>
                <text
                  x="100"
                  y="100"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={styles.progressText}
                >
                  {completionPercentage}%
                </text>
              </svg>
            </div>
            <div style={styles.progressInfo}>
              <div style={styles.progressStat}>
                <span style={styles.progressLabel}>Completed:</span>
                <span style={styles.progressValue}>{stats.completed}</span>
              </div>
              <div style={styles.progressStat}>
                <span style={styles.progressLabel}>Remaining:</span>
                <span style={styles.progressValue}>{stats.pending}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>🥧 Priority Distribution</h3>
          <div style={styles.pieContainer}>
            <PieChart data={priorityData} />
            <div style={styles.legend}>
              {priorityData.map((item, index) => (
                <div key={index} style={styles.legendItem}>
                  <div style={{...styles.legendColor, background: item.color}}></div>
                  <span style={styles.legendLabel}>{item.label}</span>
                  <span style={styles.legendValue}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>📊 Task Status Overview</h3>
        <div style={styles.barChartContainer}>
          <BarChart 
            data={[
              { label: 'Completed', value: stats.completed, color: '#43e97b' },
              { label: 'Pending', value: stats.pending, color: '#f5576c' },
              { label: 'High Priority', value: stats.highPriority, color: '#fa8231' }
            ]}
          />
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
const StatCard = ({ icon, title, value, color }) => (
  <div style={{...styles.statCard, borderTop: `4px solid ${color}`}}>
    <div style={styles.statIcon}>{icon}</div>
    <div style={styles.statContent}>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statTitle}>{title}</div>
    </div>
  </div>
);

// Pie Chart Component
const PieChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  
  if (total === 0) {
    return (
      <div style={styles.emptyChart}>
        <p>No data to display</p>
      </div>
    );
  }

  let currentAngle = 0;
  const radius = 80;
  const cx = 100;
  const cy = 100;

  const slices = data.map((item, index) => {
    const percentage = (item.count / total) * 100;
    const angle = (item.count / total) * 360;
    
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const x1 = cx + radius * Math.cos((Math.PI * startAngle) / 180);
    const y1 = cy + radius * Math.sin((Math.PI * startAngle) / 180);
    const x2 = cx + radius * Math.cos((Math.PI * endAngle) / 180);
    const y2 = cy + radius * Math.sin((Math.PI * endAngle) / 180);

    const largeArc = angle > 180 ? 1 : 0;

    const pathData = [
      `M ${cx} ${cy}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');

    return (
      <path
        key={index}
        d={pathData}
        fill={item.color}
        stroke="white"
        strokeWidth="2"
      />
    );
  });

  return (
    <svg width="200" height="200" viewBox="0 0 200 200">
      {slices}
    </svg>
  );
};

// Bar Chart Component
const BarChart = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div style={styles.barChart}>
      {data.map((item, index) => (
        <div key={index} style={styles.barItem}>
          <div style={styles.barLabel}>{item.label}</div>
          <div style={styles.barWrapper}>
            <div 
              style={{
                ...styles.bar,
                width: `${(item.value / maxValue) * 100}%`,
                background: item.color
              }}
            >
              <span style={styles.barValue}>{item.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
  },
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#7f8c8d',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.25rem',
    marginBottom: '2rem',
  },
  statCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '1.5rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  statIcon: {
    fontSize: '2.5rem',
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statTitle: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
    marginTop: '0.25rem',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  chartCard: {
    background: 'white',
    borderRadius: '16px',
    padding: '1.75rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  },
  chartTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
  },
  progressCircle: {
    position: 'relative',
  },
  progressText: {
    fontSize: '2rem',
    fontWeight: 'bold',
    fill: '#2c3e50',
  },
  progressInfo: {
    display: 'flex',
    gap: '2rem',
  },
  progressStat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
  },
  progressValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  pieContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2rem',
  },
  legend: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    width: '100%',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
  },
  legendColor: {
    width: '20px',
    height: '20px',
    borderRadius: '4px',
  },
  legendLabel: {
    flex: 1,
    fontSize: '0.95rem',
    color: '#2c3e50',
  },
  legendValue: {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  barChartContainer: {
    padding: '1rem 0',
  },
  barChart: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  barItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  barLabel: {
    fontSize: '0.95rem',
    color: '#2c3e50',
    fontWeight: '600',
  },
  barWrapper: {
    background: '#f8f9fa',
    borderRadius: '8px',
    overflow: 'hidden',
    height: '40px',
  },
  bar: {
    height: '100%',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: '1rem',
    transition: 'width 0.5s ease',
    minWidth: '40px',
  },
  barValue: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  emptyChart: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '200px',
    color: '#95a5a6',
    fontSize: '1rem',
  },
};

export default Dashboard;
