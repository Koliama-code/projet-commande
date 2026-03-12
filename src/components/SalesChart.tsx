
'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', Ventes: 4000 },
  { name: 'Fev', Ventes: 3000 },
  { name: 'Mar', Ventes: 2000 },
  { name: 'Avr', Ventes: 2780 },
  { name: 'Mai', Ventes: 1890 },
  { name: 'Juin', Ventes: 2390 },
  { name: 'Juil', Ventes: 3490 },
];

export default function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Ventes" stroke="#14b8a6" activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
