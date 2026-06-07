import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
  } from "recharts";
  
  function ScoreChart({ candidates }) {
    const data = candidates.map((c) => ({
      name: c.name,
      score: c.score,
    }));
  
    return (
      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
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
  
  export default ScoreChart;