
// src/BabyCharts.jsx
import { useMemo, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar, Scatter } from 'react-chartjs-2'

// Enregistrement des composants Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function BabyCharts({ data }) {
  const [chartKey, setChartKey] = useState(0);

  // --- 1. Préparation "Volume Quotidien" ---
  const dailyVolumeData = useMemo(() => {
    const volumeByDate = data.reduce((acc, curr) => {
      const date = curr.date;
      acc[date] = (acc[date] || 0) + curr.quantity_ml;
      return acc;
    }, {});

    const sortedDates = Object.keys(volumeByDate).sort((a, b) => new Date(a) - new Date(b));

    return {
      labels: sortedDates,
      datasets: [
        {
          label: 'Volume total (ml)',
          data: sortedDates.map(date => volumeByDate[date]),
          backgroundColor: 'rgba(255, 99, 132, 0.6)',
          borderRadius: 4,
          hoverBackgroundColor: 'rgba(255, 99, 132, 1)',
        }
      ]
    };
  }, [data]);

  // --- 2. Préparation "Rhythm Plot" (Scatter) ---
  const rhythmData = useMemo(() => {
    const scatterPoints = data.map(item => {
      const [hours, minutes] = item.time.split(':').map(Number);
      const timeDecimal = hours + minutes / 60;

      return {
        x: item.date,
        y: timeDecimal,
        r: item.quantity_ml / 20
      };
    }).sort((a, b) => new Date(a.x) - new Date(b.x));

    return {
      datasets: [{
        label: 'Biberon',
        data: scatterPoints,
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        borderColor: 'transparent',
      }]
    };
  }, [data]);

  // --- 3. Préparation "Heures Préférées" ---
  const hourlyDistData = useMemo(() => {
    const hoursCount = new Array(24).fill(0);
    data.forEach(item => {
      const hour = parseInt(item.time.split(':')[0], 10);
      hoursCount[hour] += item.quantity_ml;
    });

    return {
      labels: Array.from({ length: 24 }, (_, i) => `${i}h`),
      datasets: [{
        label: 'Volume cumulé (ml)',
        data: hoursCount,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderRadius: 4,
      }]
    };
  }, [data]);

  // --- Styles et Options ---
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        font: { size: 16, weight: '300', family: 'system-ui' },
        color: '#333',
        padding: { bottom: 20 }
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } },
      y: { grid: { color: '#f0f0f0' }, border: { display: false } }
    }
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '25px',
    marginBottom: '40px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    height: '400px',
    display: 'flex',
    flexDirection: 'column'
  };

  const captionStyle = {
    marginTop: '15px',
    fontSize: '0.9rem',
    color: '#95a5a6',
    textAlign: 'center',
    fontStyle: 'italic'
  };

  return (
    <div className="charts-container" style={{ width: '100%' }}>

      {/* CHART 1 */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          {/* Titre géré par le plugin ou ici ? Le plugin title est utilisé dans options. On peut laisser. */}
          {/* Bouton Replay */}
          <button
            onClick={() => setChartKey(prev => prev + 1)}
            style={{
              background: '#f3f4f6', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', color: '#555'
            }}
          >
            🔄 Rejouer l'animation
          </button>
        </div>

        <Scatter
          key={chartKey} // Force le remount pour rejouer l'animation
          data={rhythmData}
          options={{
            ...commonOptions,
            plugins: {
              ...commonOptions.plugins,
              title: { ...commonOptions.plugins.title, text: 'Le Rythme (Jours vs Heures)' },
              tooltip: {
                callbacks: {
                  label: (context) => {
                    const raw = context.raw;
                    // On recalcule quantité et heure pour l'affichage
                    const quantity = raw.r * 20;
                    const h = Math.floor(raw.y);
                    const m = Math.round((raw.y - h) * 60).toString().padStart(2, '0');
                    return `📅 ${raw.x}   🕒 ${h}h${m}   🍼 ${quantity}ml`;
                  }
                }
              }
            },
            scales: {
              x: { type: 'category', ticks: { maxTicksLimit: 6 } },
              y: { min: 0, max: 24, reverse: true } // Heures inversées pour avoir minuit en haut (0)
            },
            elements: { point: { radius: (ctx) => ctx.raw.r } },
            animation: {
              duration: 1000,
              easing: 'easeOutQuart',
              delay: (context) => {
                // Délai progressif simple basé sur l'index de la donnée
                return context.dataIndex * 50;
              }
            }
          }}
        />
        <p style={captionStyle}>
          Chaque point est un biberon. Plus le point est gros, plus la quantité bue est grande.
          Observez si les points disparaissent de la nuit (0h-6h) au fil du temps !
        </p>
      </div>

      {/* CHART 2 */}
      <div style={cardStyle}>
        <Bar
          data={dailyVolumeData}
          options={{
            ...commonOptions,
            plugins: { ...commonOptions.plugins, title: { ...commonOptions.plugins.title, text: 'Appétit Quotidien (Volume Total)' } }
          }}
        />
        <p style={captionStyle}>
          Total de lait bu par jour. Permet de repérer les pics de croissance ou les jours de maladie (baisse).
        </p>
      </div>

      {/* CHART 3 */}
      <div style={cardStyle}>
        <Bar
          data={hourlyDistData}
          options={{
            ...commonOptions,
            plugins: { ...commonOptions.plugins, title: { ...commonOptions.plugins.title, text: 'Heures de Fringale (Cumul)' } }
          }}
        />
        <p style={captionStyle}>
          À quelle heure a-t-on le plus bu au total sur ces 3 mois ?
        </p>
      </div>
    </div>
  );
}