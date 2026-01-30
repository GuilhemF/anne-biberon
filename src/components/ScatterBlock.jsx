// src/components/ScatterBlock.jsx
import { useMemo } from 'react';
import { Scatter } from 'react-chartjs-2';

export default function ScatterBlock({ data, style, titleStyle }) {

  // 1. Préparation des données
  const chartData = useMemo(() => {
    // On trie d'abord les données par date pour que l'axe X soit chronologique
    // C'est indispensable pour que l'animation "coule" de gauche à droite
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

    const scatterPoints = sortedData.map(item => {
      const [hours, minutes] = item.time.split(':').map(Number);
      const timeDecimal = hours + minutes / 60;

      return {
        x: item.date,
        y: timeDecimal,
        r: item.quantity_ml / 20
      };
    });

    return {
      datasets: [{
        label: 'Biberon',
        data: scatterPoints,
        // Ta couleur avec transparence
        backgroundColor: 'rgba(226, 149, 120, 0.6)',
        hoverBackgroundColor: 'rgba(226, 149, 120, 1)',
        borderColor: 'transparent',
      }]
    };
  }, [data]);

  const captionStyle = {
    marginTop: '10px',
    fontSize: '0.85rem',
    color: '#94a3b8',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: '1.4'
  };

  // 3. Configuration des options (Axes & Animation)
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      point: {
        radius: (context) => context.raw?.r || 4
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => {
            const raw = context.raw;
            const quantity = Math.round(raw.r * 20);
            const h = Math.floor(raw.y);
            const m = Math.round((raw.y - h) * 60).toString().padStart(2, '0');
            const dateFr = new Date(raw.x).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
            return `📅 ${dateFr}   🕒 ${h}h${m}   🍼 ${quantity}ml`;
          }
        }
      }
    },
    scales: {
      x: {
        type: 'category', // Important pour gérer les dates string
        display: true,    // On affiche l'axe
        grid: { display: false }, // Pas de grille verticale pour garder le look épuré
        ticks: {
          maxTicksLimit: 4, // Seulement 3 ou 4 dates
          color: '#94a3b8', // Gris doux
          font: { size: 11 },
          callback: function (value, index, values) {
            // value est l'index ici, on récupère le label via l'API du scale
            const label = this.getLabelForValue(value);
            const date = new Date(label);
            return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
          }
        }
      },
      y: {
        display: true,
        reverse: true,
        min: 0,
        max: 24,
        grid: {
          display: true,
          color: '#f1f5f9',
          drawBorder: false,
        },
        border: { display: false }, // Cache la ligne de l'axe Y (bordure gauche)
        ticks: {
          display: true,
          stepSize: 4, // Affiche 0h, 4h, 8h, 12h, 16h, 20h, 24h
          color: '#cbd5e1',
          font: { size: 11 },
          callback: (value) => value + 'h' // Ajoute le 'h' après le chiffre
        }
      }
    },
    layout: { padding: { top: 0, bottom: 0, left: 0, right: 10 } },
    animation: {
      duration: 1500, // Un peu plus lent pour apprécier
      easing: 'easeOutQuart',
      delay: (context) => context.dataIndex * 15 // Cascade
    }
  };

  return (
    <div style={style}>
      <h2 style={titleStyle}>Le Rythme</h2>

      <div style={{ flex: 1, width: "100%", minHeight: 0, position: 'relative' }}>
        {/* L'ajout de key={data.length} force React à recréer le graph si le nombre de données change, ce qui relance l'anim */}
        <Scatter key={data.length} data={chartData} options={options} />
      </div>

      <p style={captionStyle}>
        Chaque point est un biberon. Plus le point est gros, plus la quantité bue est grande.
      </p>
    </div>
  );
}