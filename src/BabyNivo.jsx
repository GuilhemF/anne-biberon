import { useMemo } from 'react'
import { ResponsiveCalendar } from '@nivo/calendar'
import { ResponsiveScatterPlot } from '@nivo/scatterplot'
import { ResponsiveBar } from '@nivo/bar'
import { ResponsiveRadialBar } from '@nivo/radial-bar'

// --- THÈME "AWWWARDS" ---
const theme = {
  background: "#ffffff",
  text: {
    fontSize: 12,
    fill: "#333333",
    fontFamily: "'Inter', sans-serif",
  },
  axis: {
    domain: { line: { stroke: "#f0f0f0", strokeWidth: 1 } },
    ticks: {
      line: { stroke: "#f0f0f0", strokeWidth: 1 },
      text: { fontSize: 11, fill: "#9ca3af" } // Gris doux
    },
    legend: { text: { fontSize: 12, fill: "#6b7280" } }
  },
  grid: { line: { stroke: "#f3f4f6", strokeWidth: 1, strokeDasharray: "4 4" } }, // Grille en pointillés
  tooltip: {
    container: {
      background: "#ffffff",
      color: "#333333",
      fontSize: 12,
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
      padding: "12px",
      border: "1px solid #f3f4f6"
    }
  }
}

export default function BabyNivo({ data }) {

  // --- 1. DATA: CALENDAR HEATMAP ---
  const calendarData = useMemo(() => {
    const grouped = data.reduce((acc, curr) => {
      const day = curr.date; // Format YYYY-MM-DD attendu
      acc[day] = (acc[day] || 0) + curr.quantity_ml;
      return acc;
    }, {});
    return Object.keys(grouped).map(key => ({ day: key, value: grouped[key] }));
  }, [data]);

  const { from, to } = useMemo(() => {
    if (calendarData.length === 0) return { from: '2026-01-01', to: '2026-12-31' };
    const dates = calendarData.map(d => d.day).sort();
    return { from: dates[0], to: dates[dates.length - 1] };
  }, [calendarData]);

  // --- 2. DATA: SCATTER PLOT (CORRIGÉ) ---
  const scatterData = useMemo(() => {
    return [{
      id: "Biberons",
      data: data.map(item => {
        const [h, m] = item.time.split(':').map(Number);
        return {
          x: new Date(item.date),
          y: h + m / 60,
          volume: item.quantity_ml, // <--- ICI : on renomme 'size' en 'volume'
          formattedTime: item.time
        };
      })
    }];
  }, [data]);

  // --- 3. DATA: RADIAL BAR (L'HORLOGE 24H) ---
  const radialData = useMemo(() => {
    // Initialiser 24h
    const hours = Array.from({ length: 24 }, (_, i) => ({
      id: `${i}h`,
      data: [{ x: "Volume", y: 0 }]
    }));

    data.forEach(item => {
      const h = parseInt(item.time.split(':')[0], 10);
      if (hours[h]) {
        hours[h].data[0].y += item.quantity_ml;
      }
    });

    return hours;
  }, [data]);

  // --- 4. DATA: BAR CHART ---
  const barData = useMemo(() => {
    return [...calendarData].sort((a, b) => new Date(a.day) - new Date(b.day));
  }, [calendarData]);

  // --- STYLES ---
  const chartContainerStyle = {
    height: '400px',
    marginBottom: '40px',
    backgroundColor: 'white',
    borderRadius: '24px', // Plus arrondi
    padding: '30px',
    border: '1px solid #f3f4f6', // Bordure subtile
    // boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', // Ombre très légère
  };

  const titleStyle = {
    fontSize: '1.1rem',
    fontWeight: '700',
    marginBottom: '25px',
    color: '#1f2937',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  return (
    <div style={{ width: '100%', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>

      {/* --- VISUALISATION 1 : CALENDRIER --- */}
      <div style={{ ...chartContainerStyle, height: '350px' }}>
        <h3 style={titleStyle}><span>📅</span> Intensité Journalière</h3>
        <ResponsiveCalendar
          data={calendarData}
          from={from}
          to={to}
          emptyColor="#f3f4f6"
          colors={['#e0f2f1', '#80cbc4', '#26a69a', '#004d40']} // Dégradé Teal
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          yearSpacing={40}
          monthBorderColor="#ffffff"
          dayBorderWidth={2}
          dayBorderColor="#ffffff"
          theme={theme}
          tooltip={({ day, value, color }) => (
            <div style={{ padding: '8px 12px', color: '#fff', background: color, borderRadius: '8px', fontWeight: 'bold' }}>
              {day} : {value} ml
            </div>
          )}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>

        {/* --- VISUALISATION 2 : LE RYTHME (SCATTER FIXÉ) --- */}
        <div style={chartContainerStyle}>
          <h3 style={titleStyle}><span>🕰️</span> Rythme & Distribution</h3>
          <ResponsiveScatterPlot
            data={scatterData}
            margin={{ top: 20, right: 20, bottom: 70, left: 50 }}

            // 1. AXES ET ÉCHELLES
            xScale={{ type: 'time', format: '%Y-%m-%d', precision: 'day' }}
            xFormat="time:%Y-%m-%d"
            yScale={{ type: 'linear', min: 0, max: 24, reversed: true }}

            // 2. RENDU "BASIC" (Taille dynamique et proportionnelle)
            nodeSize={node => {
              // Surface proportionnelle au volume (racine carrée)
              // Borné entre 8px et 32px comme demandé
              return Math.max(8, Math.min(32, Math.sqrt(node.data.volume) * 1.9));
            }}
            colors={['rgba(255, 159, 28, 0.6)']} // Transparence pour voir les superpositions

            // 3. DÉSACTIVATION ANIMATIONS & EFFETS
            animate={false}
            useMesh={true} // Garde ça pour voir l'infobulle au survol
            blendMode="normal"

            // 4. AXES VISUELS
            axisTop={null}
            axisRight={null}
            axisBottom={{
              format: '%d/%m',
              tickValues: 5,
              tickSize: 0,
              tickPadding: 15,
            }}
            axisLeft={{
              tickValues: [0, 6, 12, 18, 24],
              tickSize: 0,
              tickPadding: 10,
              format: (v) => `${v}h`
            }}

            // 5. TOOLTIP SIMPLE
            tooltip={({ node }) => (
              <div style={{ ...theme.tooltip.container }}>
                <strong>{node.formattedX || node.data.x.toLocaleDateString()}</strong><br />
                Heure : {node.data.formattedTime}<br />
                Quantité : {node.data.volume} ml
              </div>
            )}
          />
        </div>

        {/* --- VISUALISATION 3 : HORLOGE APPÉTIT (RADIAL) --- */}
        {/* --- VISUALISATION 3 : HORLOGE APPÉTIT (RADIAL) --- */}
        <div style={{ ...chartContainerStyle, height: '600px' }}> {/* Hauteur augmentée pour grossir le cercle */}
          <h3 style={titleStyle}><span>🍩</span> L'Horloge de l'Appétit (24h)</h3>
          <ResponsiveRadialBar
            data={radialData}
            valueFormat=">-.2f"

            // 👇 CONFIGURATION OPTIMISÉE :
            padding={0.05}      // Un peu d'espace pour la lisibilité
            innerRadius={0.15}  // Petit trou central pour l'esthétique
            cornerRadius={2}

            margin={{ top: 20, right: 20, bottom: 20, left: 20 }} // Marges minimales

            // Axes activés pour la légende
            radialAxisStart={{ tickSize: 5, tickPadding: 5, tickRotation: 0 }}
            circularAxisOuter={{
              tickSize: 5,
              tickPadding: 12,
              tickRotation: 0
            }}
            // On peut aussi laisser circularAxisOuter par défaut pour toutes les heures si c'est ce que voulait l'user :
            // circularAxisOuter={{ tickSize: 5, tickPadding: 12, tickRotation: 0 }}

            colors={['#ffbf69']}
            tracksColor="#f3f4f6"
            enableRadialGrid={false}
            enableCircularGrid={true}
            theme={theme}
            tooltip={({ bar }) => (
              <div style={{ ...theme.tooltip.container }}>
                <strong>{bar.category}</strong> <br />
                Total bu : {bar.value} ml
              </div>
            )}
          />
        </div>

      </div>

      {/* --- VISUALISATION 4 : VOLUME BAR --- */}
      <div style={chartContainerStyle}>
        <h3 style={titleStyle}><span>📊</span> Tendance Volume (Évolution)</h3>
        <ResponsiveBar
          data={barData}
          keys={['value']}
          indexBy="day"
          margin={{ top: 10, right: 10, bottom: 40, left: 50 }}
          padding={0.4}
          colors={['#2ec4b6']}
          borderRadius={6}
          theme={theme}
          enableLabel={false}
          enableGridY={true}
          axisBottom={{
            tickSize: 0,
            tickPadding: 15,
            format: (v) => {
              const d = new Date(v);
              return d.getDate() % 3 === 0 ? `${d.getDate()}/${d.getMonth() + 1}` : '';
            }
          }}
          axisLeft={{
            tickSize: 0,
            tickPadding: 10,
            legend: 'ml / jour',
            legendPosition: 'middle',
            legendOffset: -45
          }}
          tooltip={({ indexValue, value, color }) => (
            <div style={{ ...theme.tooltip.container }}>
              <strong>{indexValue}</strong><br />
              Total : <span style={{ color }}>{value} ml</span>
            </div>
          )}
        />
      </div>

    </div>
  )
}