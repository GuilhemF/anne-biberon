import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';

export default function VolumeBlock({ data, style, titleStyle }) {
  const chartData = useMemo(() => {
    const distinctDates = [...new Set(data.map(d => d.date))].sort().slice(-7);
    const volumes = distinctDates.map(date => {
        return data.filter(d => d.date === date).reduce((a, b) => a + b.quantity_ml, 0);
    });
    return {
      labels: distinctDates.map(d => {
         const [y, m, day] = d.split('-');
         return `${day}/${m}`;
      }),
      datasets: [{
        data: volumes,
        backgroundColor: '#A4C3B2',
        borderRadius: 20,
        barThickness: 12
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
      <h2 style={titleStyle}>7 Jours</h2>
      <div style={{ flex: 1 }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}