import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const SalesAndBenefitChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 45 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="Month" 
          interval={0}
          angle={-0}
          // textAnchor="end"
        />
        <YAxis label={{ value: 'Benefit', angle: -90, position: 'insideLeft' }} />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="EmployeeBenefit"
          stroke="#8884d8"
          strokeWidth={3}
          name="Employee Benefit" 
          label={{ position: 'top', fill: '#000', fontSize: 11, fontWeight:"bold" }} 
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SalesAndBenefitChart; 
