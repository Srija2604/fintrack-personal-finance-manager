import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ChartSection({ transactions }) {
  let income = 0;
  let expense = 0;

  const categoryTotals = {};

  transactions.forEach((item) => {
    if (item.type === "Income") {
      income += item.amount;
    } else {
      expense += item.amount;
      categoryTotals[item.category] =
        (categoryTotals[item.category] || 0) + item.amount;
    }
  });

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const categoryData = Object.keys(categoryTotals).map((category) => ({
    name: category,
    value: categoryTotals[category],
  }));

  const COLORS = ["#22c55e", "#ef4444"];
  const CATEGORY_COLORS = [
    "#f97316",
    "#3b82f6",
    "#8b5cf6",
    "#eab308",
    "#06b6d4",
    "#ec4899",
    "#84cc16",
  ];
console.log(categoryData);
console.log(transactions);
  return (
    <>
      <div className="chart-section">
        <h2>Financial Overview</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-section">
        <h2>Expense by Category</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={categoryData} dataKey="value" outerRadius={100} label>
              {categoryData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export default ChartSection;