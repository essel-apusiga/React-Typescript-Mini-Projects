// components/LetterFrequencyChart.tsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type LetterStat = {
  letter: string;
  count: number;
  percentage: number;
};

interface LetterFrequencyChartProps {
  data: LetterStat[];
}

const LetterFrequencyChart: React.FC<LetterFrequencyChartProps> = ({ data }) => {
  if (!data.length) return null;

  return (
    <section className="w-full max-w-5xl">
      <h2 className="text-2xl font-semibold mb-4 text-center">Letter Frequency (%)</h2>
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis
              dataKey="letter"
              tick={{ fill: "white" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis stroke="#ccc" hide />
            <Tooltip
              contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
              labelStyle={{ color: "#fff" }}
              itemStyle={{ color: "#fbbf24" }}
            />
            <Bar dataKey="percentage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default LetterFrequencyChart;
