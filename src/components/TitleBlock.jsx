// src/components/TitleBlock.jsx
import { useMemo } from 'react';

// Petit utilitaire interne
const formatDateFR = (dateString) => {
  if (!dateString) return '';
  const [y, m, d] = dateString.split('-');
  return `${d}/${m}/${y}`;
};

export default function TitleBlock({ data, style }) {
  const stats = useMemo(() => {
    if (!data || !data.length) return { total: 0, avg: 0, min: 0, max: 0, start: '-', end: '-' };

    const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    const volumes = data.map(d => d.quantity_ml);
    const totalVolume = volumes.reduce((acc, cur) => acc + cur, 0);
    const uniqueDays = [...new Set(sorted.map(d => d.date))];
    const avgDaily = Math.round(totalVolume / (uniqueDays.length || 1));
    const minQty = Math.min(...volumes);
    const maxQty = Math.max(...volumes);

    return {
      total: new Intl.NumberFormat('fr-FR').format(totalVolume),
      avg: new Intl.NumberFormat('fr-FR').format(avgDaily),
      min: minQty,
      max: maxQty,
      start: formatDateFR(sorted[0].date),
      end: formatDateFR(sorted[sorted.length - 1].date),
    };
  }, [data]);

  // Styles internes ajustés (Plus gros & Plus contrasté)
  const s = {
    // TITRE : Plus gros (2.8rem)
    h1: {
      fontFamily: '"Fraunces", serif',
      fontWeight: '600',
      fontSize: '2.8rem', // Augmenté
      lineHeight: '1',
      margin: '0 0 10px 0',
      color: '#0f172a', // Gris très foncé (presque noir)
      letterSpacing: '-0.02em'
    },

    // DATES : Plus foncé (#475569) et un peu plus grand
    dateRange: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: '500', // Un peu plus gras pour la lisibilité
      fontSize: '0.85rem', // Augmenté
      color: '#475569', // Gris plus soutenu
      marginBottom: '16px', // Plus d'espace sous le titre
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },

    statRow: { display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, justifyContent: 'flex-start' },
    group: { display: 'flex', flexDirection: 'column', gap: '0px' },

    // LABELS : Plus lisibles
    label: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: '600',
      fontSize: '0.75rem',
      color: '#334155', // Gris foncé
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '0px'
    },

    // VALEURS PRINCIPALES : Beaucoup plus grosses
    value: {
      fontFamily: '"Fraunces", serif',
      fontWeight: '600',
      fontSize: '2.5rem', // Augmenté (était 1.8)
      color: '#E29578',
      lineHeight: 1
    },

    miniStats: { display: 'flex', gap: '30px' },

    // MINI LABELS
    miniLabel: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: '600',
      fontSize: '0.7rem',
      color: '#475569', // Gris plus foncé
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '2px'
    },

    // MINI VALEURS
    miniValue: {
      fontFamily: '"Fraunces", serif',
      fontWeight: '600',
      fontSize: '1.4rem', // Augmenté (était 1.1)
      color: '#1e293b' // Gris foncé
    },

    // UNITÉS (ml)
    unit: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: '500',
      fontSize: '1rem',
      color: '#64748b', // Gris moyen (lisible)
      marginLeft: '4px'
    }
  };

  return (
    <div style={{ ...style }}>
      <h1 style={s.h1}>Anne<br />Biberon</h1>
      <p style={s.dateRange}>{stats.start} — {stats.end}</p>

      <div style={s.statRow}>
        <div style={s.group}>
          <div style={s.label}>Total Consommé</div>
          <div style={s.value}>{stats.total}<span style={s.unit}>ml</span></div>
        </div>

        <div style={s.group}>
          <div style={s.label}>Moyenne / Jour</div>
          <div style={{ ...s.value, color: "#A4C3B2" }}>{stats.avg}<span style={s.unit}>ml</span></div>
        </div>

        <div style={s.miniStats}>
          <div style={s.group}>
            <div style={s.miniLabel}>Min</div>
            <div style={s.miniValue}>{stats.min}<span style={{ ...s.unit, fontSize: '0.8rem' }}>ml</span></div>
          </div>
          <div style={s.group}>
            <div style={s.miniLabel}>Max</div>
            <div style={s.miniValue}>{stats.max}<span style={{ ...s.unit, fontSize: '0.8rem' }}>ml</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}