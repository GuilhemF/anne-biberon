import { useMemo } from 'react';
import { Scatter } from 'react-chartjs-2';

export default function ScatterBlock({ data, style, titleStyle }) {
  const chartData = useMemo(() => {
    return {
      datasets: [{
        label: 'Biberon',
        data: data.map(item => {
            const [h, m] = item.time.split(':').map(Number);
            return { x: item.date, y: h + m/60, r: item.quantity_ml / 25 }
        }),
        backgroundColor: '#E29578', 
        hoverBackgroundColor: '#D08468',
      }]
    };
  }, [data]);

  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
        x: { type: 'category', display: false }, 
        y: { display: true, reverse: true, min: 0, max: 24, grid: { display: false }, ticks: { display: false } }
    },
    layout: { padding: 10 }
  };

  return (
    <div style={style}>
      <h2 style={titleStyle}>Le Rythme</h2>
      <div style={{ flex: 1, width: "100%" }}>
        <Scatter data={chartData} options={options} />
      </div>
    </div>
  );
}