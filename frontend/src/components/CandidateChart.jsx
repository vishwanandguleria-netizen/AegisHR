import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
  } from "recharts";
  
  function CandidateChart({ candidates }) {
    return (
      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={candidates}>
          <CartesianGrid strokeDasharray="3 3" />
  
          <XAxis dataKey="name" />
  
          <YAxis />
  
          <Tooltip />
  
          <Bar
            dataKey="score"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }
  
  export default CandidateChart;