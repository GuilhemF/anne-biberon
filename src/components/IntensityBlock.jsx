import { useMemo } from 'react';
import { ResponsiveTimeRange } from '@nivo/calendar';

export default function IntensityBlock({ data, style, titleStyle }) {
  const { calendarData, start, end } = useMemo(() => {
    if (!data.length) return { calendarData: [], start: '2026-01-01', end: '2026-01-01' };

    // On trie pour être sûr d'avoir le bon début/fin
    const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Aggrégation des quantités par jour
    const agg = data.reduce((acc, curr) => {
      acc[curr.date] = (acc[curr.date] || 0) + curr.quantity_ml;
      return acc;
    }, {});

    return {
      calendarData: Object.keys(agg).map(date => ({ value: agg[date], day: date })),
      start: sorted[0].date,
      end: sorted[sorted.length - 1].date
    };
  }, [data]);

  return (
    <div id="intensity" style={style}>
      <h2 style={titleStyle}>Intensité</h2>
      <div style={{ flex: 1, width: "100%", minHeight: 0 }}>
        <ResponsiveTimeRange
          data={calendarData}
          from={start}
          to={end}
          emptyColor="#f1f5f9"
          colors={["#d6e2d9", "#a4c3b2", "#78a288", "#4d8263"]}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          dayBorderWidth={2}
          dayBorderColor="#ffffff"
          dayRadius={4}

          // --- AJOUT DU TOOLTIP SYMPA ---
          tooltip={({ day, value }) => {
            const date = new Date(day);
            const dateFr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

            return (
              <div style={{
                padding: '6px 10px',
                background: '#1e293b', // Fond foncé pour le contraste
                color: '#fff',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '500',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                📅 {dateFr} &nbsp; 🍼{value}ml
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}