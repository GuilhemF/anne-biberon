// src/BabyRecharts.jsx
import { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ScatterChart,
    Scatter,
    ZAxis,
    ReferenceLine,
    RadialBarChart,
    RadialBar,
    Legend
} from 'recharts';

// --- STYLES & COMPOSANTS ---

const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '24px',
    padding: '30px',
    marginBottom: '40px',
    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)',
    border: '1px solid #f3f4f6',
    height: '500px', // Augmenté un peu pour être sûr
    display: 'flex',
    flexDirection: 'column'
};

const chartWrapperStyle = {
    flex: 1,
    minHeight: 0,
    width: '100%',
    position: 'relative' // Nécessaire pour l'enfant absolu
};

const titleStyle = {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
};

// Tooltip personnalisé "Premium"
const CustomTooltip = ({ active, payload, label, unit = 'ml' }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div style={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                fontSize: '13px'
            }}>
                <p style={{ fontWeight: 600, marginBottom: '5px', color: '#374151' }}>
                    {label || data.formattedDate}
                </p>
                <p style={{ color: payload[0].color, margin: 0 }}>
                    {payload[0].name}: <strong>{payload[0].value} {unit}</strong>
                </p>
                {data.formattedTime && (
                    <p style={{ color: '#6b7280', margin: '5px 0 0 0', fontSize: '11px' }}>
                        Heure : {data.formattedTime}
                    </p>
                )}
            </div>
        );
    }
    return null;
};

export default function BabyRecharts({ data }) {

    // --- 1. DATA: VOLUME QUOTIDIEN ---
    const dailyData = useMemo(() => {
        const grouped = data.reduce((acc, curr) => {
            acc[curr.date] = (acc[curr.date] || 0) + curr.quantity_ml;
            return acc;
        }, {});

        return Object.keys(grouped)
            .sort((a, b) => new Date(a) - new Date(b))
            .map(date => {
                const d = new Date(date);
                return {
                    dateStr: `${d.getDate()}/${d.getMonth() + 1}`, // Format DD/MM pour l'axe X
                    fullDate: date,
                    volume: grouped[date]
                };
            });
    }, [data]);

    // --- 2. DATA: SCATTER PLOT (RYTHME) ---
    const scatterData = useMemo(() => {
        return data.map(item => {
            const [h, m] = item.time.split(':').map(Number);
            return {
                // Axe X : Timestamp pour que Recharts gère l'échelle temporelle correctement
                x: new Date(item.date).getTime(),
                // Axe Y : Heure décimale (ex: 14.5)
                y: h + (m / 60),
                // Axe Z : Taille du point
                z: item.quantity_ml,
                // Infos pour le tooltip
                formattedTime: item.time,
                formattedDate: new Date(item.date).toLocaleDateString(),
                quantity: item.quantity_ml
            };
        }).sort((a, b) => a.x - b.x); // Tri par date pour éviter les bugs de rendu
    }, [data]);

    // --- 3. DATA: DISTRIBUTION HORAIRE ---
    const hourlyData = useMemo(() => {
        const hours = new Array(24).fill(0).map((_, i) => ({ hour: i, volume: 0 }));
        data.forEach(item => {
            const h = parseInt(item.time.split(':')[0], 10);
            hours[h].volume += item.quantity_ml;
        });
        // On ajoute une couleur (fill) pour éviter le noir par défaut et on trie si nécessaire
        // Pour un RadialBarChart concentrique, l'ordre compte pour le rayon.
        // Si on veut une "spirale", on garde 0->23.
        return hours.map(h => ({
            ...h,
            label: `${h.hour}h`,
            fill: '#8884d8' // Couleur "sympa" (Violet soft)
        }));
    }, [data]);

    return (
        <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>

            {/* ... (Chart 1 & 2 omitted in replacement if not touched, but I need to target correctly) ... */}
            {/* Actually, the ReplaceFileContent targets specific lines. I'll target the hourlyData definition AND the RadialBarChart part. 
                Wait, I can use multi_replace or just one big replace if contiguous? No, they are far apart.
                I will do multi_replace to fix data gen AND the component.
            */}


            {/* --- GRAPHIQUE 1 : EVOLUTION VOLUME (BarChart) --- */}
            <div style={cardStyle}>
                <h3 style={titleStyle}><span>📊</span> Tendance Volume (Barres)</h3>
                <div style={chartWrapperStyle}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="dateStr"
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
                                <Bar
                                    dataKey="volume"
                                    name="Volume"
                                    fill="#2ec4b6"
                                    radius={[6, 6, 0, 0]}
                                    barSize={40}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* --- GRAPHIQUE 2 : RYTHME (ScatterChart) --- */}
            <div style={cardStyle}>
                <h3 style={titleStyle}><span>🕰️</span> Rythme & Distribution (Nuage)</h3>
                <div style={chartWrapperStyle}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

                                {/* AXE X : TEMPS (DATE) */}
                                <XAxis
                                    type="number"
                                    dataKey="x"
                                    domain={['dataMin', 'dataMax']} // Force le début/fin exacts des données pour éviter le vide
                                    name="Date"
                                    tickFormatter={(unixTime) => new Date(unixTime).toLocaleDateString(undefined, { day: '2-digit', month: '2-digit' })}
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                    tickCount={6}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                {/* AXE Y : HEURES (INVERSÉ pour avoir 0h en haut) */}
                                <YAxis
                                    type="number"
                                    dataKey="y"
                                    name="Heure"
                                    domain={[0, 24]}
                                    reversed={true} // Minuit en haut, 23h en bas
                                    tickFormatter={(hour) => `${hour}h`}
                                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickCount={7} // 0h, 4h, 8h...
                                />

                                {/* AXE Z : TAILLE DES BULLES */}
                                <ZAxis type="number" dataKey="z" range={[50, 400]} name="Quantité" unit="ml" />

                                <Tooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            const data = payload[0].payload;
                                            return (
                                                <div style={{
                                                    backgroundColor: 'white',
                                                    border: '1px solid #e5e7eb',
                                                    borderRadius: '8px',
                                                    padding: '10px',
                                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                                    color: '#1f2937' // AJOUT DE COULEUR DE TEXTE
                                                }}>
                                                    <strong>{data.formattedDate}</strong><br />
                                                    Heure : {data.formattedTime}<br />
                                                    <span style={{ color: '#ff9f1c', fontWeight: 'bold' }}>Quantité : {data.quantity} ml</span>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />

                                <Scatter name="Biberons" data={scatterData} fill="#ff9f1c" fillOpacity={0.6} />

                                {/* Ligne repère pour midi (optionnel) */}
                                <ReferenceLine y={12} stroke="#e5e7eb" strokeDasharray="3 3" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* --- GRAPHIQUE 3 : HEURES PRÉFÉRÉES (Histogramme) --- */}
            <div style={cardStyle}>
                <h3 style={titleStyle}><span>🍩</span> Heures de Fringale (Cumul)</h3>
                <div style={chartWrapperStyle}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={hourlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis
                                dataKey="label"
                                tick={{ fontSize: 11, fill: '#9ca3af' }}
                                axisLine={false}
                                tickLine={false}
                                interval={1} // Affiche une heure sur deux pour ne pas surcharger
                            />
                            <YAxis hide /> {/* On cache l'axe Y pour un look plus épuré */}
                            <Tooltip
                                cursor={{ fill: '#f3f4f6' }}
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div style={{
                                                backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '10px'
                                            }}>
                                                Heure : <strong>{label}</strong><br />
                                                <span style={{ color: '#8b5cf6' }}>Total bu : {payload[0].value} ml</span>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar
                                dataKey="volume"
                                fill="#8b5cf6" // Violet
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* --- GRAPHIQUE 4 : RADIAL BAR (STYLE JAUGE/SPIRALE) --- */}
            <div style={cardStyle}>
                <h3 style={titleStyle}><span>🎯</span> Radial Bar Chart (Recharts)</h3>
                <div style={chartWrapperStyle}>
                    <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart
                            cx="50%"
                            cy="50%"
                            innerRadius="30%"
                            outerRadius="100%"
                            barSize={20}
                            data={hourlyData}
                            startAngle={180}
                            endAngle={0}
                        >
                            <RadialBar
                                minAngle={15}
                                label={{ position: 'insideStart', fill: '#fff', fontSize: 10 }}
                                background
                                clockWise={true}
                                dataKey="volume"
                                cornerRadius={10} // Barres arrondies
                            />
                            <Legend
                                iconSize={10}
                                width={120}
                                height={140}
                                layout="vertical"
                                verticalAlign="middle"
                                wrapperStyle={{ top: '50%', right: 0, transform: 'translate(0, -50%)', lineHeight: '24px' }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                                itemStyle={{ color: '#8884d8' }}
                            />
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
    );
}