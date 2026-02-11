interface DonutChartProps {
  data: Array<{ name: string; value: number; percentage: number }>;
}

export default function DonutChart({ data }: DonutChartProps) {
  const colors = [
    'oklch(0.646 0.222 41.116)', // chart-1
    'oklch(0.6 0.118 184.704)',   // chart-2
    'oklch(0.398 0.07 227.392)',  // chart-3
    'oklch(0.828 0.189 84.429)',  // chart-4
    'oklch(0.769 0.188 70.08)',   // chart-5
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  const slices = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 50 + 40 * Math.cos(startRad);
    const y1 = 50 + 40 * Math.sin(startRad);
    const x2 = 50 + 40 * Math.cos(endRad);
    const y2 = 50 + 40 * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    const pathData = [
      `M 50 50`,
      `L ${x1} ${y1}`,
      `A 40 40 0 ${largeArc} 1 ${x2} ${y2}`,
      `Z`,
    ].join(' ');

    return {
      path: pathData,
      color: colors[index % colors.length],
      name: item.name,
      percentage: item.percentage,
    };
  });

  return (
    <div className="w-64 h-64">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {slices.map((slice, index) => (
          <path
            key={index}
            d={slice.path}
            fill={slice.color}
            className="transition-opacity hover:opacity-80"
          />
        ))}
        <circle cx="50" cy="50" r="20" fill="oklch(var(--background))" />
      </svg>
    </div>
  );
}
