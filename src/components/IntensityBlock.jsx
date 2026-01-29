import { useMemo } from 'react';
import { ResponsiveTimeRange } from '@nivo/calendar';

export default function IntensityBlock({ data, style, titleStyle }) {
  const { calendarData, start, end } = useMemo(() => {
    if(!data.length) return { calendarData: [], start: '2026-01-01', end: '2026-01-01' };
    const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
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
    <div style={style}>
      <h2 style={titleStyle}>Intensité</h2>
      <div style={{ height: "100%", width: "100%" }}>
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
          weekdayLegendOffset={0}
          weekdayTicks={[]}
        />
      </div>
    </div>
  );
}