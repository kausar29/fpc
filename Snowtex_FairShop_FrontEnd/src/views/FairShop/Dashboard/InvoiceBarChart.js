import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const InvoiceBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis
        dataKey="date"
        interval={0}
        angle={-45}
        textAnchor="end"
      />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="totalInvoice"
        fill="#8884d8"
        barSize={40}
        radius={[10, 10, 0, 0]}
        name="Date Wise Invoice"
      />
    </BarChart>
  </ResponsiveContainer>
);

export default InvoiceBarChart;
