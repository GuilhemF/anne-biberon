// src/components/HoursBlock.jsx
import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';

export default function HoursBlock({ data, style, titleStyle }) {

  // 1. Préparation des données (Cumul par heure)
  const chartData = useMemo(() => {
    const hoursCount = new Array(24).fill(0);

    data.forEach(item => {
      // On extrait l'heure (ex: "14:30" -> 14)
      const hour = parseInt(item.time.split(':')[0], 10);
      hoursCount[hour] += item.quantity_ml;
    });

    return {
      labels: Array.from({ length: 24 }, (_, i) => `${i}h`),
      datasets: [{
        label: 'Volume cumulé',
        data: hoursCount,
        // On reprend le style Terracotta du Scatter pour l'harmonie
        backgroundColor: 'rgba(226, 149, 120, 0.6)',
        hoverBackgroundColor: 'rgba(226, 149, 120, 1)',
        borderRadius: 4,
        barPercentage: 0.7, // Barres un peu plus fines et élégantes
      }]
    };
  }, [data]);

  // 2. Style de la légende (texte du bas)
  const captionStyle = {
    marginTop: '10px',
    fontSize: '0.85rem',
    color: '#94a3b8',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: '1.4'
  };

  // 3. Configuration des options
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
          label: (context) => `🍼 ${context.raw} ml bus à cette heure`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          maxTicksLimit: 8, // On évite d'afficher les 24h pour ne pas surcharger
          color: '#94a3b8',
          font: { size: 11 }
        },
        border: { display: false }
      },
      y: {
        grid: {
          color: '#f1f5f9',
          drawBorder: false,
        },
        border: { display: false },
        ticks: { display: false } // On cache les valeurs Y pour garder le design épuré
      }
    },
    layout: { padding: 5 },
    animation: {
      duration: 800,
      easing: 'easeOutQuart'
    }
  };

  return (
    <div style={style}>
      <h2 style={titleStyle}>Heures de Fringale</h2>

      <div style={{ flex: 1, width: "100%", minHeight: 0 }}>
        <Bar data={chartData} options={options} />
      </div>

      <p style={captionStyle}>
        À quelle heure a-t-on le plus bu au total sur cette période ?
      </p>
    </div>
  );
}