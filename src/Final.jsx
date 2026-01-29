// src/Final.jsx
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
  
  import TitleBlock from './components/TitleBlock'
  import ScatterBlock from './components/ScatterBlock'
  import IntensityBlock from './components/IntensityBlock'
  import VolumeBlock from './components/VolumeBlock'
  import HoursBlock from './components/HoursBlock'
  
  ChartJS.register(CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend)
  
  export default function Final({ data }) {
    
    const styles = {
      page: {
          backgroundColor: '#FDFCF8',
          minHeight: '100vh',
          width: '100vw',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '7.5vw',
          boxSizing: 'border-box',
      },
      gridContainer: {
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)', 
          gridTemplateRows: 'repeat(4, 1fr)', 
          gridTemplateAreas: `
              "titre titre scatter scatter scatter scatter"
              "titre titre scatter scatter scatter scatter"
              "nivo nivo scatter scatter scatter scatter"
              "nivo nivo volume volume heure heure"
          `,
          gap: '16px',
          width: '100%', maxWidth: '1400px', height: '800px',
      },
      cardBase: {
          backgroundColor: '#FFFFFF', 
          borderRadius: '32px', 
          padding: '16px',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.03)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative',
          minWidth: 0, minHeight: 0
      },
      // --- LE STYLE GLOBAL DU TITRE H2 ---
      chartTitle: {
          fontFamily: '"Fraunces", serif', 
          fontWeight: '600', 
          fontSize: '1.8rem', 
          marginBottom: '8px', 
          marginTop: '0',
          color: '#1E293B'
      }
    };
  
    return (
      <div style={styles.page}>
          <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@100&display=swap');
              body { margin: 0; background-color: #FDFCF8; }
              @media (max-width: 1024px) {
                  .bento-grid-container { display: flex !important; flexDirection: column !important; height: auto !important; }
                  .bento-cell { width: 100% !important; height: 400px !important; margin-bottom: 24px; }
              }
          `}</style>
  
          <div className="bento-grid-container" style={styles.gridContainer}>
              
              {/* TitleBlock est à part (il a un H1), on ne lui passe pas titleStyle */}
              <TitleBlock 
                  data={data} 
                  style={{ ...styles.cardBase, gridArea: 'titre', backgroundColor: 'transparent', boxShadow: 'none', paddingLeft: 0 }} 
              />
  
              {/* Pour les autres, on passe titleStyle */}
              <ScatterBlock 
                  data={data} 
                  style={{ ...styles.cardBase, gridArea: 'scatter' }} 
                  titleStyle={styles.chartTitle}
              />
  
              <IntensityBlock 
                  data={data} 
                  style={{ ...styles.cardBase, gridArea: 'nivo' }} 
                  titleStyle={styles.chartTitle}
              />
  
              <VolumeBlock 
                  data={data} 
                  style={{ ...styles.cardBase, gridArea: 'volume' }} 
                  titleStyle={styles.chartTitle}
              />
  
              <HoursBlock 
                  data={data} 
                  style={{ ...styles.cardBase, gridArea: 'heure' }} 
                  titleStyle={styles.chartTitle}
              />
  
          </div>
      </div>
    )
  }