import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";


function MonthlyChart({ transactions }) {

  const monthlyData = {};

  transactions.forEach((item) => {
  if (!item.date) return;

    const month = new Date(item.date)
      .toLocaleString("default", {
        month: "short",
      });


    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        Income: 0,
        Expense: 0,
      };
    }


    if (item.type === "Income") {
      monthlyData[month].Income += item.amount;
    } else {
      monthlyData[month].Expense += item.amount;
    }

  });


  const data = Object.values(monthlyData);


  return (

    <div className="chart-section">

      <h2>Monthly Overview</h2>


      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />


          <Bar
            dataKey="Income"
            fill="#22c55e"
          />

          <Bar
            dataKey="Expense"
            fill="#ef4444"
          />


        </BarChart>


      </ResponsiveContainer>


    </div>

  );

}


export default MonthlyChart;