import SummaryCard from "./SummaryCard";

import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
} from "react-icons/fa";

function Dashboard({ transactions }) {
  let income = 0;
  let expense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "Income") {
      income += Number(transaction.amount);
    } else {
      expense += Number(transaction.amount);
    }
  });

  const balance = income - expense;
  const savings = balance;

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        Dashboard
      </h1>

      <div className="cards-grid">

        <SummaryCard
          title="Balance"
          amount={balance}
          icon={<FaWallet />}
          className="balance"
        />

        <SummaryCard
          title="Income"
          amount={income}
          icon={<FaArrowUp />}
          className="income"
        />

        <SummaryCard
          title="Expense"
          amount={expense}
          icon={<FaArrowDown />}
          className="expense"
        />

        <SummaryCard
          title="Savings"
          amount={savings}
          icon={<FaPiggyBank />}
          className="savings"
        />

      </div>

    </div>
  );
}

export default Dashboard;