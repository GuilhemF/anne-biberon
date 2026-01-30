// src/components/VolumeBlock.jsx
import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';

export default function VolumeBlock({ data, style, titleStyle }) {

  // 1. Préparation des données (Volume Quotidien TOTAL)
  const chartData = useMemo(() => {
    const volumeByDate = data.reduce((acc, curr) => {
      acc[curr.date] = (acc[curr.date] || 0) + curr.quantity_ml;
      return acc;
    }, {});

    const sortedDates = Object.keys(volumeByDate).sort((a, b) => new Date(a) - new Date(b));

    return {
      labels: sortedDates,
      datasets: [{
        label: 'Volume total',
        data: sortedDates.map(date => volumeByDate[date]),
        backgroundColor: 'rgba(164, 195, 178, 0.6)',
        hoverBackgroundColor: 'rgba(164, 195, 178, 1)',
        borderRadius: 4,
        barPercentage: 0.7,
      }]
    };
  }, [data]);

  // 2. Style de la légende (Zéro marge)
  const captionStyle = {
    margin: 0, // Suppression totale des marges
    fontSize: '0.85rem',
    color: '#94a3b8',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: '1.4'
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          title: (context) => {
            const date = new Date(context[0].label);
            return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
          },
          label: (context) => `🍼 ${context.raw} ml bus`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          maxTicksLimit: 7,
          color: '#94a3b8',
          font: { size: 10 },
          callback: function (value) {
            const label = this.getLabelForValue(value);
            const date = new Date(label);
            return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
          }
        },
        border: { display: false }
      },
      y: { display: false } // On cache tout l'axe Y
    },
    layout: { padding: 5 },
    animation: {
      duration: 1000,
      easing: 'easeOutQuart'
    }
  };

  return (
    <div style={style}>
      {/* On écrase le style reçu pour forcer margin: 0 */}
      <h2 style={{ ...titleStyle, margin: 0 }}>Appétit Quotidien</h2>

      <div style={{ flex: 1, width: "100%", minHeight: 0 }}>
        <Bar data={chartData} options={options} />
      </div>

      <p style={captionStyle}>
        Total de lait bu par jour. Repère les pics ou les baisses.
      </p>
    </div>
  );
}