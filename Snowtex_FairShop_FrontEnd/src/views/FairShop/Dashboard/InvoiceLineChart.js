import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const InvoiceLineChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 45 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          interval={0}
          angle={-45}
          textAnchor="end"
        />
        <YAxis label={{ value: 'Invoices', angle: -90, position: 'insideLeft' }} />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="totalInvoice"
          stroke="#8884d8"
          strokeWidth={3}
          name="Date Wise Invoice"
          label={{ position: 'top', fill: '#000', fontSize: 11, fontWeight:"bold" }} 
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default InvoiceLineChart;
