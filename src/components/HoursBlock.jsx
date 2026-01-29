import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';

export default function HoursBlock({ data, style, titleStyle }) {
  const chartData = useMemo(() => {
    const buckets = new Array(24).fill(0);
    data.forEach(d => {
        const h = parseInt(d.time.split(':')[0]);
        buckets[h] += d.quantity_ml;
    });
    return {
      labels: Array.from({length: 24}, (_, i) => `${i}h`),
      datasets: [{
        data: buckets,
        backgroundColor: '#FFDDD2',
        borderRadius: 20,
        barThickness: 6
      }]
    };
  }, [data]);

  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { display: false }, y: { display: false, beginAtZero: true } }
  };

  return (
    <div style={style}>
      <h2 style={titleStyle}>Heures</h2>
      <div style={{ flex: 1 }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}