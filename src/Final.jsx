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
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0',
            boxSizing: 'border-box',
        },
        // Configuration Desktop par défaut
        gridContainer: {
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gridTemplateRows: 'repeat(4, 1fr)',
            gridTemplateAreas: `
              "titre titre scatter scatter scatter scatter"
              "titre titre scatter scatter scatter scatter "
              "nivo nivo scatter scatter scatter scatter"
              "nivo nivo volume volume heure heure"
          `,
            gap: '16px', // Espacement un peu plus aéré
            width: '100%', maxWidth: '1400px', height: '800px',
            padding: '20px' // Marge interne pour ne pas coller aux bords de l'écran
        },
        cardBase: {
            backgroundColor: '#FFFFFF',
            borderRadius: '24px', // Arrondis plus doux comme sur les captures
            padding: '20px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)', // Ombre subtile
            display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative',
            minWidth: 0, minHeight: 0
        },
        chartTitle: {
            fontFamily: '"Fraunces", serif',
            fontWeight: '600',
            fontSize: '1.4rem',
            marginBottom: '12px',
            marginTop: '0',
            textAlign: 'center',
            color: '#1E293B'
        }
    };

    return (
        <div style={styles.page}>
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@300;400;500;600&display=swap');
              
              body { margin: 0; background-color: #FDFCF8; font-family: 'Inter', sans-serif; }

              /* RESPONSIVE MOBILE (< 992px) */
              @media (max-width: 992px) {
                  .bento-grid-container {
                      display: grid !important;
                      /* Une seule colonne */
                      grid-template-columns: 1fr !important;
                      /* Hauteur automatique pour empiler les blocs */
                      grid-template-rows: auto 500px 350px 350px 350px !important; 
                      /* L'ordre demandé */
                      grid-template-areas: 
                          "titre"
                          "scatter"
                          "volume"
                          "heure"
                          "nivo" !important;
                      height: auto !important;
                      padding: 16px !important;
                      gap: 24px !important;
                  }
                  
                  /* On force une hauteur minimale pour les graphiques sur mobile */
                  .bento-grid-container > div {
                      min-height: 0; /* Reset */
                  }
              }
          `}</style>

            <div className="bento-grid-container" style={styles.gridContainer}>

                <TitleBlock
                    data={data}
                    style={{ ...styles.cardBase, gridArea: 'titre' }}
                />

                <ScatterBlock
                    data={data}
                    style={{ ...styles.cardBase, gridArea: 'scatter' }}
                    titleStyle={styles.chartTitle}
                />

                <IntensityBlock
                    data={data}
                    style={{ ...styles.cardBase, gridArea: 'heure' }}
                    titleStyle={styles.chartTitle}
                />

                <VolumeBlock
                    data={data}
                    style={{ ...styles.cardBase, gridArea: 'volume' }}
                    titleStyle={styles.chartTitle}
                />

                <HoursBlock
                    data={data}
                    style={{ ...styles.cardBase, gridArea: 'nivo' }}
                    titleStyle={styles.chartTitle}
                />

            </div>
        </div>
    )
}