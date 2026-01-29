import { useMemo } from 'react';

// Petit utilitaire interne ou à mettre dans un fichier utils
const formatDateFR = (dateString) => {
    if (!dateString) return '';
    const [y, m, d] = dateString.split('-');
    return `${d}/${m}/${y}`;
};

export default function TitleBlock({ data, style }) {
  const stats = useMemo(() => {
    if (!data || !data.length) return { total: 0, avg: 0, start: '-', end: '-' };

    // Tri des données
    const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const totalVolume = sorted.reduce((acc, cur) => acc + cur.quantity_ml, 0);
    const uniqueDays = [...new Set(sorted.map(d => d.date))];
    const avgDaily = Math.round(totalVolume / (uniqueDays.length || 1));

    return {
      total: new Intl.NumberFormat('fr-FR').format(totalVolume),
      avg: new Intl.NumberFormat('fr-FR').format(avgDaily),
      start: formatDateFR(sorted[0].date),
      end: formatDateFR(sorted[sorted.length - 1].date),
    };
  }, [data]);

  // Styles internes spécifiques au contenu
  const s = {
    h1: { fontFamily: '"Fraunces", serif', fontWeight: '600', fontSize: '4.5rem', lineHeight: '1', margin: '0 0 20px 0', color: '#1E293B', letterSpacing: '-0.02em' },
    dateRange: { fontFamily: '"Inter", sans-serif', fontWeight: '100', fontSize: '1rem', color: '#94A3B8', marginBottom: 'auto', textTransform: 'uppercase', letterSpacing: '0.1em' },
    label: { fontFamily: '"Inter", sans-serif', fontWeight: '100', fontSize: '0.9rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' },
    value: { fontFamily: '"Fraunces", serif', fontWeight: '600', fontSize: '3rem', color: '#E29578', lineHeight: 1 },
    unit: { fontFamily: '"Inter", sans-serif', fontWeight: '100', fontSize: '1.5rem', color: '#94A3B8' }
  };

  return (
    <div style={style}>
      <h1 style={s.h1}>Anne<br/>Biberon</h1>
      <p style={s.dateRange}>{stats.start} — {stats.end}</p>

      <div style={{ marginTop: "auto", paddingBottom: "20px" }}>
        <div style={{ marginBottom: "30px" }}>
          <div style={s.label}>Total Consommé</div>
          <div style={s.value}>{stats.total}<span style={s.unit}> ml</span></div>
        </div>
        <div>
          <div style={s.label}>Moyenne / Jour</div>
          <div style={{ ...s.value, color: "#A4C3B2" }}>{stats.avg}<span style={s.unit}> ml</span></div>
        </div>
      </div>
    </div>
  );
}