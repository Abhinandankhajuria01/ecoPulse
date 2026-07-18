"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface WeeklyTrendChartProps {
  data: { name: string; emissions: number }[];
}

export function WeeklyTrendChart({ data }: WeeklyTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)" }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)" }} dx={-10} />
        <Tooltip 
          contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "8px" }}
          itemStyle={{ color: "var(--foreground)" }}
        />
        <Line
          type="monotone"
          dataKey="emissions"
          stroke="var(--primary)"
          strokeWidth={3}
          dot={{ r: 4, fill: "var(--primary)" }}
          activeDot={{ r: 6, fill: "var(--primary)" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
